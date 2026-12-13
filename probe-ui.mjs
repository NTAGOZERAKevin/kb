import { spawn } from 'node:child_process';
import { writeFileSync, rmSync } from 'node:fs';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const profile = 'C:/Users/LENOVO/AppData/Local/Temp/sgb-probe-profile';
rmSync(profile, { recursive: true, force: true });

const chrome = spawn(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--remote-debugging-port=9333',
  `--user-data-dir=${profile}`,
  'about:blank',
]);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await sleep(2500);

const targets = await (await fetch('http://127.0.0.1:9333/json/list')).json();
const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));

let id = 0;
const pending = new Map();
ws.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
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
  const res = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(name, Buffer.from(res.result.data, 'base64'));
}

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', {
  width: 390,
  height: 844,
  deviceScaleFactor: 1,
  mobile: true,
});

await send('Page.navigate', { url: 'http://localhost:5173/login' });
await sleep(3500);
console.log(
  'login mobile metrics',
  await evalJs(`JSON.stringify({inner: innerWidth, scroll: document.documentElement.scrollWidth, card: document.querySelector('[role=dialog]')?.getBoundingClientRect().toJSON()})`),
);
await shot('login-m.png');

await send('Emulation.clearDeviceMetricsOverride');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'http://localhost:5173/' });
await sleep(3500);
await evalJs(`document.querySelector('[aria-label="Open the AI assistant"]')?.click()`);
await sleep(1200);
await shot('ai-desktop.png');

// Mobile AI panel
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await sleep(800);
console.log(
  'ai mobile metrics',
  await evalJs(`JSON.stringify({inner: innerWidth, scroll: document.documentElement.scrollWidth, panel: document.querySelector('[role=dialog][aria-label="AI shopping assistant"]')?.getBoundingClientRect().toJSON()})`),
);
await shot('ai-mobile.png');

ws.close();
chrome.kill();
