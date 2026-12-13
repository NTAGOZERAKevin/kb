import { readFileSync } from 'node:fs';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import hpp from 'hpp';
import morgan from 'morgan';
import { env } from './config/env.js';
import { apiLimiter } from './middleware/rateLimit.middleware.js';
import { sanitizeRequest } from './middleware/security.middleware.js';
import { errorHandler, notFound } from './middleware/error.middleware.js';
import apiRoutes from './routes/index.js';
import { ApiError } from './utils/ApiError.js';

const app = express();

const loginPageTemplate = readFileSync(new URL('./views/login.html', import.meta.url), 'utf8');

const googleButton = `<a class="google-button" href="/api/v1/auth/google">
        <svg viewBox="0 0 18 18" aria-hidden="true" focusable="false">
          <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.91c1.7-1.57 2.69-3.88 2.69-6.62Z"/>
          <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.26c-.81.54-1.84.86-3.05.86-2.34 0-4.32-1.58-5.03-3.71H.96v2.33A9 9 0 0 0 9 18Z"/>
          <path fill="#FBBC05" d="M3.97 10.71a5.4 5.4 0 0 1 0-3.42V4.96H.96a9 9 0 0 0 0 8.08l3.01-2.33Z"/>
          <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.96l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58Z"/>
        </svg>
        Continue with Google
      </a>`;

const googleNotice = `<p class="notice">Sign in with Google is not configured yet. Add <code>GOOGLE_CLIENT_ID</code> and <code>GOOGLE_CLIENT_SECRET</code> to the server's <code>.env</code> file and restart the API.</p>`;

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderLoginPage(req, res) {
  const error = typeof req.query.google_error === 'string' ? req.query.google_error : '';

  const notice = env.google.isConfigured
    ? error
      ? `<p class="notice">${escapeHtml(error)}</p>`
      : ''
    : googleNotice;

  // The button is always shown with the Google logo; it simply is not clickable
  // until the OAuth client credentials are present in the environment.
  const button = env.google.isConfigured
    ? googleButton
    : googleButton.replace('href="/api/v1/auth/google"', 'href="#" aria-disabled="true"');

  res
    .type('html')
    .send(loginPageTemplate.replace('{{NOTICE}}', notice).replace('{{BUTTON}}', button));
}

const localDevOrigin = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i;

function isAllowedOrigin(origin) {
  if (env.clientUrls.includes(origin)) {
    return true;
  }

  if (env.isProduction) {
    return false;
  }

  // Outside production, any local dev server is fine: Vite falls back to the next
  // free port, and 127.0.0.1/localhost are the same machine to the developer.
  return origin === 'null' || localDevOrigin.test(origin);
}

app.disable('x-powered-by');

app.use('/uploads', express.static(env.uploadDir, { maxAge: '7d', index: false }));

if (env.trustProxy > 0) {
  app.set('trust proxy', env.trustProxy);
}

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  }),
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || isAllowedOrigin(origin)) {
        callback(null, true);
        return;
      }

      callback(
        new ApiError(403, `This origin (${origin}) is not allowed to access the API`),
      );
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 86400,
  }),
);

app.use(compression());
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));
app.use(cookieParser());
app.use(sanitizeRequest);
app.use(hpp());

if (!env.isTest) {
  app.use(morgan(env.isProduction ? 'combined' : 'dev'));
}

app.get('/', (req, res) => {
  // Browsers get the sign-in page so the Google button is easy to find; API
  // clients (Accept: application/json or */*) keep getting the JSON summary.
  if (req.accepts(['html', 'json']) === 'html') {
    renderLoginPage(req, res);
    return;
  }

  res.json({
    success: true,
    name: 'Sharon Glow Boutique API',
    version: 'v1',
    documentation: '/api/v1/health',
  });
});

// Standalone sign-in page so the Google button has somewhere to render when
// there is no separate frontend running (open http://localhost:<PORT>/login).
app.get('/login', renderLoginPage);
app.get('/signin', renderLoginPage);

app.use('/api', apiLimiter);
app.use('/api/v1', apiRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
