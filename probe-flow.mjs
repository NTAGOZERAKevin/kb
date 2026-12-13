import { spawn } from 'node:child_process';
import { writeFileSync, rmSync } from 'node:fs';
import dotenv from 'dotenv';

dotenv.config({ path: './backend/.env', quiet: true });

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const profile = 'C:/Users/LENOVO/AppData/Local/Temp/sgb-flow-profile';
rmSync(profile, { recursive: true, force: true });

const chrome = spawn(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--remote-debugging-port=9334',
  `--user-data-dir=${profile}`,
  'about:blank',
]);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await sleep(2500);

const targets = await (await fetch('http://127.0.0.1:9334/json/list')).json();
const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));

let id = 0;
const pending = new Map();
const logs = [];
ws.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
    return;
  }
  if (msg.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(msg.params.type)) {
    logs.push(`[console.${msg.params.type}] ${msg.params.args.map((a) => a.value ?? a.description).join(' ')}`);
  }
  if (msg.method === 'Runtime.exceptionThrown') {
    logs.push(`[exception] ${msg.params.exceptionDetails.exception?.description ?? msg.params.exceptionDetails.text}`);
  }
  if (msg.method === 'Network.responseReceived' && msg.params.response.status >= 400) {
    logs.push(`[network ${msg.params.response.status}] ${msg.params.response.url}`);
  }
});
function send(method, params = {}) {
  const mid = ++id;
  ws.send(JSON.stringify({ id: mid, method, params }));
  return new Promise((r) => pending.set(mid, r));
}
async function evalJs(expression) {
  const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  return res.result?.result?.value;
}
async function shot(name) {
  const res = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  writeFileSync(name, Buffer.from(res.result.data, 'base64'));
}
const waitFor = async (expr, ms = 8000) => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await evalJs(expr)) return true;
    await sleep(200);
  }
  return false;
};

await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

// 1. Sign-in page via navbar modal and via /login
await send('Page.navigate', { url: 'http://localhost:5173/login' });
await waitFor(`!!document.querySelector('#login-email')`);
await evalJs(`(() => {
  const email = document.querySelector('#login-email');
  const pass = document.querySelector('#login-password');
  const setVal = (el, v) => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  };
  setVal(email, ${JSON.stringify(process.env.ADMIN_EMAIL)});
  setVal(pass, ${JSON.stringify(process.env.ADMIN_PASSWORD)});
  document.querySelector('form button[type=submit]').click();
  return true;
})()`);
await sleep(4000);
console.log('after sign in ->', await evalJs('location.pathname'));
await shot('signin-after.png');

// 2. Sign out then AI chat
await evalJs(`fetch('/api/v1/auth/logout', { method: 'POST', credentials: 'include' })`);
await send('Page.navigate', { url: 'http://localhost:5173/' });
await waitFor(`!!document.querySelector('[aria-label="Open the AI assistant"]')`);
await evalJs(`document.querySelector('[aria-label="Open the AI assistant"]').click()`);
await waitFor(`!!document.querySelector('[role=dialog][aria-label="AI shopping assistant"]')`);
await evalJs(`[...document.querySelectorAll('button')].find(b => b.textContent.trim().includes('Delivery'))?.click()`);
await sleep(6000);
console.log('ai panel text:', (await evalJs(`document.querySelector('[role=dialog][aria-label="AI shopping assistant"]')?.innerText`))?.slice(0, 900));
await shot('ai-chat.png');

console.log('--- logs ---');
console.log(logs.join('\n') || '(none)');
ws.close();
chrome.kill();
