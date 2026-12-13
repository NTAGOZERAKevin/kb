import { randomBytes } from 'node:crypto';
import { env } from '../config/env.js';
import {
  User,
  passwordNeedsRehash,
  verifyPassword,
} from '../models/user.model.js';
import {
  buildGoogleAuthUrl,
  exchangeCodeForProfile,
} from '../services/google.service.js';
import { recordActivity } from '../services/activityLog.service.js';
import {
  clearAuthCookie,
  setAuthCookie,
  signAccessToken,
} from '../services/token.service.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const GOOGLE_STATE_COOKIE = 'bom_google_state';
const GOOGLE_STATE_COOKIE_PATH = '/api/v1/auth/google';

function googleStateCookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'lax',
    path: GOOGLE_STATE_COOKIE_PATH,
  };
}

function clientRedirectUrl(params) {
  const url = new URL(env.clientUrls[0] || 'http://localhost:5173');

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  return url.toString();
}

function withoutPassword(user) {
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;

  const existingUser = await User.existsByEmail(email);
  if (existingUser) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  const user = await User.create({
    name,
    email,
    password,
    phone,
  });

  const token = signAccessToken(user);
  setAuthCookie(res, token);

  await recordActivity({
    userId: user._id,
    action: 'auth.register',
    req,
  });

  res.status(201).json({
    success: true,
    message: 'Your account has been created',
    data: { user },
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findByEmail(email, { withPassword: true });

  if (!user) {
    await recordActivity({
      action: 'auth.login_failed',
      req,
      metadata: { email },
    });
    throw new ApiError(401, 'Invalid email or password');
  }

  if (!user.password) {
    throw new ApiError(401, 'This account signs in with Google. Use "Continue with Google" instead.');
  }

  const passwordMatches = await verifyPassword(password, user.password);

  if (!passwordMatches) {
    await recordActivity({
      userId: user._id,
      action: 'auth.login_failed',
      req,
    });
    throw new ApiError(401, 'Invalid email or password');
  }

  if (!user.isActive) {
    throw new ApiError(403, 'This account has been deactivated. Please contact support.');
  }

  // Upgrade hashes created with the old, slower work factor so the next sign-in
  // is fast. A failure here must not block a valid sign-in.
  if (passwordNeedsRehash(user.password)) {
    try {
      await User.setPassword(user._id, password);
    } catch {
      // Ignore: the current password still works.
    }
  }

  await User.recordLogin(user._id);
  user.lastLogin = new Date();

  const token = signAccessToken(user);
  setAuthCookie(res, token);

  await recordActivity({
    userId: user._id,
    action: 'auth.login',
    req,
  });

  res.json({
    success: true,
    message: 'Welcome back',
    data: { user: withoutPassword(user) },
  });
});

// Starts the Google OAuth 2.0 flow: the sign-in button simply links here.
// The one-time `state` value is kept in an httpOnly cookie so the callback can
// confirm the response belongs to this browser session.
export const googleRedirect = asyncHandler(async (_req, res) => {
  if (!env.google.isConfigured) {
    throw new ApiError(503, 'Sign in with Google is not configured yet');
  }

  const state = randomBytes(32).toString('hex');

  res.cookie(GOOGLE_STATE_COOKIE, state, {
    ...googleStateCookieOptions(),
    maxAge: 10 * 60 * 1000,
  });

  res.redirect(buildGoogleAuthUrl({ state, redirectUri: env.google.redirectUri }));
});

export const googleCallback = asyncHandler(async (req, res) => {
  if (!env.google.isConfigured) {
    throw new ApiError(503, 'Sign in with Google is not configured yet');
  }

  const { code, state, error } = req.query;
  const expectedState = req.cookies?.[GOOGLE_STATE_COOKIE] ?? '';

  res.clearCookie(GOOGLE_STATE_COOKIE, googleStateCookieOptions());

  if (error) {
    res.redirect(clientRedirectUrl({ google_error: 'Google sign-in was cancelled' }));
    return;
  }

  if (
    typeof code !== 'string' ||
    !code ||
    typeof state !== 'string' ||
    !state ||
    state !== expectedState
  ) {
    res.redirect(
      clientRedirectUrl({ google_error: 'Google sign-in could not be verified. Please try again.' }),
    );
    return;
  }

  let profile;

  try {
    profile = await exchangeCodeForProfile({ code, redirectUri: env.google.redirectUri });
  } catch (err) {
    if (!(err instanceof ApiError)) {
      throw err;
    }

    res.redirect(clientRedirectUrl({ google_error: err.message }));
    return;
  }

  let user = await User.findByGoogleId(profile.googleId);

  if (!user) {
    const existingUser = await User.findByEmail(profile.email);

    // An email/password account with the same address keeps working: Google is
    // linked to it instead of creating a second account with the same email.
    user = existingUser
      ? await User.linkGoogleAccount(existingUser._id, profile)
      : await User.createGoogleUser(profile);
  }

  if (!user.isActive) {
    res.redirect(
      clientRedirectUrl({
        google_error: 'This account has been deactivated. Please contact support.',
      }),
    );
    return;
  }

  await User.recordLogin(user._id);

  const token = signAccessToken(user);
  setAuthCookie(res, token);

  await recordActivity({
    userId: user._id,
    action: 'auth.login_google',
    req,
  });

  res.redirect(clientRedirectUrl({ google: 'success' }));
});

export const logout = asyncHandler(async (_req, res) => {
  clearAuthCookie(res);

  res.json({
    success: true,
    message: 'You have been signed out',
  });
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: { user: req.user },
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone, address } = req.body;

  const existingUser = await User.findById(req.user._id);

  if (!existingUser) {
    throw new ApiError(404, 'That account could not be found');
  }

  const addressPatch = address
    ? Object.fromEntries(
        Object.entries(address).filter(([, value]) => value !== undefined && value !== ''),
      )
    : undefined;

  const user = await User.updateProfile(req.user._id, {
    name,
    phone,
    address: addressPatch,
  });

  await recordActivity({
    userId: user._id,
    action: 'auth.profile_updated',
    req,
  });

  res.json({
    success: true,
    message: 'Your details have been updated',
    data: { user },
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user._id, { withPassword: true });

  if (!user) {
    throw new ApiError(404, 'That account could not be found');
  }

  const passwordMatches = await verifyPassword(currentPassword, user.password);

  if (!passwordMatches) {
    throw new ApiError(401, 'Your current password is incorrect');
  }

  await User.setPassword(user._id, newPassword);

  await recordActivity({
    userId: user._id,
    action: 'auth.password_changed',
    req,
  });

  res.json({
    success: true,
    message: 'Your password has been updated',
  });
});
