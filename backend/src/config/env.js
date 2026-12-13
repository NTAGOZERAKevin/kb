import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const backendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const required = ['MONGODB_URI', 'JWT_SECRET'];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

if (process.env.JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET must be at least 32 characters long');
}

const nodeEnv = process.env.NODE_ENV || 'development';
const port = Number(process.env.PORT || 5000);
const trustProxy = Number(process.env.TRUST_PROXY || 0);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a valid port number');
}

export const env = Object.freeze({
  nodeEnv,
  isProduction: nodeEnv === 'production',
  isTest: nodeEnv === 'test',
  port,
  trustProxy,
  mongodbUri: process.env.MONGODB_URI,
  mongodbDb: process.env.MONGODB_DB,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrls: (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map((url) => url.trim())
    .filter(Boolean),
  cookieName: process.env.COOKIE_NAME || 'bom_token',
  cookieMaxAgeMs: 7 * 24 * 60 * 60 * 1000,
  adminName: process.env.ADMIN_NAME || 'Sharon Glow Boutique Admin',
  adminEmail: process.env.ADMIN_EMAIL,
  adminPassword: process.env.ADMIN_PASSWORD,
  uploadDir: path.resolve(process.env.UPLOAD_DIR || path.join(backendRoot, 'uploads')),
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.SMTP_FROM || process.env.ADMIN_EMAIL,
  },
  notificationWebhookUrl: process.env.NOTIFICATION_WEBHOOK_URL,
  assistant: {
    apiKey: process.env.ASSISTANT_API_KEY || process.env.ZAI_API_KEY,
    apiBase: (
      process.env.ASSISTANT_API_BASE ||
      process.env.ZAI_API_BASE ||
      'https://api.z.ai/api/paas/v4'
    ).replace(/\/+$/, ''),
    model: process.env.ASSISTANT_MODEL || 'glm-4-flash',
    isConfigured: Boolean(process.env.ASSISTANT_API_KEY || process.env.ZAI_API_KEY),
  },
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    redirectUri:
      process.env.GOOGLE_REDIRECT_URI ||
      `http://localhost:${port}/api/v1/auth/google/callback`,
    isConfigured: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
  },
  paymentMode: process.env.PAYMENT_MODE || 'mock',
  flutterwave: {
    secretKey: process.env.FLUTTERWAVE_SECRET_KEY,
    publicKey: process.env.FLUTTERWAVE_PUBLIC_KEY,
    webhookHash: process.env.FLUTTERWAVE_WEBHOOK_HASH,
    currency: process.env.FLUTTERWAVE_CURRENCY || 'RWF',
    isConfigured: Boolean(process.env.FLUTTERWAVE_SECRET_KEY),
  },
});
