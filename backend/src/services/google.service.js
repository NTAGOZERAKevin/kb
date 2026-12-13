import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

const AUTHORIZE_ENDPOINT = 'https://accounts.google.com/o/oauth2/v2/auth';
const TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token';
const USERINFO_ENDPOINT = 'https://openidconnect.googleapis.com/v1/userinfo';

export function buildGoogleAuthUrl({ state, redirectUri }) {
  const url = new URL(AUTHORIZE_ENDPOINT);

  url.searchParams.set('client_id', env.google.clientId);
  url.searchParams.set('redirect_uri', redirectUri);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('scope', 'openid email profile');
  url.searchParams.set('state', state);
  url.searchParams.set('prompt', 'select_account');

  return url.toString();
}

async function fetchProfile(accessToken) {
  const response = await fetch(USERINFO_ENDPOINT, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!response.ok) {
    throw new ApiError(401, 'Google could not confirm this account. Please try again.');
  }

  return response.json();
}

// Exchanges the one-time authorization code for Google tokens, then reads the
// verified profile. Returns only the fields the shop needs.
export async function exchangeCodeForProfile({ code, redirectUri }) {
  const body = new URLSearchParams({
    code,
    client_id: env.google.clientId,
    client_secret: env.google.clientSecret,
    redirect_uri: redirectUri,
    grant_type: 'authorization_code',
  });

  let tokens;
  let profile;

  try {
    const tokenResponse = await fetch(TOKEN_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'application/json',
      },
      body,
    });

    if (!tokenResponse.ok) {
      throw new ApiError(401, 'Google rejected the sign-in request. Please try again.');
    }

    tokens = await tokenResponse.json();
    profile = await fetchProfile(tokens.access_token);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(502, 'Could not reach Google. Please try again in a moment.');
  }

  if (!profile.sub || !profile.email || profile.email_verified !== true) {
    throw new ApiError(
      403,
      'Google did not share a verified email address for this account.',
    );
  }

  return {
    googleId: profile.sub,
    email: profile.email,
    name: profile.name || profile.email.split('@')[0],
    avatar: profile.picture ?? null,
  };
}
