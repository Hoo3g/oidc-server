import * as OpenIDClient from 'openid-client';
import env from '../config/env.js';

const { Issuer, generators } = OpenIDClient;

let client;

/**
 * Tạo hoặc lấy lại client đã khởi tạo.
 */
export async function getClient() {
  if (client) return client;

  // Discover OIDC issuer (vd: http://localhost:4000)
  const issuer = await Issuer.discover(env.ISSUER_URL);
  console.log(`✅ Discovered issuer: ${issuer.issuer}`);

  client = new issuer.Client({
    client_id: env.CLIENT_ID,
    client_secret: env.CLIENT_SECRET,
    redirect_uris: [env.REDIRECT_URI],
    response_types: ['code'],
    token_endpoint_auth_method: 'client_secret_basic',
  });

  return client;
}

/**
 * Sinh URL để người dùng redirect tới trang đăng nhập OIDC.
 */
export async function getAuthUrl() {
  const client = await getClient();

  const state = generators.state();
  const code_verifier = generators.codeVerifier();
  const code_challenge = generators.codeChallenge(code_verifier);

  const url = client.authorizationUrl({
    scope: 'openid profile email offline_access',
    code_challenge,
    code_challenge_method: 'S256',
    state,
  });

  return { url, state, code_verifier };
}

/**
 * Xử lý callback sau khi người dùng login (được OIDC redirect về)
 */
export async function handleCallback(code, code_verifier) {
  const client = await getClient();

  // Trong v6, callback arguments là: (redirect_uri, parameters, checks)
  const tokenSet = await client.callback(env.REDIRECT_URI, { code }, { code_verifier });

  console.log('✅ Received and validated tokens');
  return tokenSet;
}

/**
 * Làm mới access token bằng refresh token
 */
export async function refreshToken(refresh_token) {
  const client = await getClient();
  const tokenSet = await client.refresh(refresh_token);
  console.log('✅ Refreshed token successfully');
  return tokenSet;
}
