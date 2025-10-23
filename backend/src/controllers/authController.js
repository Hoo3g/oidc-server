import { createUser, verifyUser } from '../services/userService.js';
import { getAuthUrl, handleCallback, refreshToken } from '../services/openidClient.js';

export async function signup(req, res, next) {
  try {
    const { email, password, name } = req.body;
    const user = await createUser(email, password, name);
    res.json({ message: 'Signup successful', user });
  } catch (err) {
    next(err);
  }
}

export async function loginRedirect(req, res, next) {
  try {
    const { url, code_verifier, state } = await getAuthUrl();
    req.session = { code_verifier, state };
    res.redirect(url);
  } catch (err) {
    next(err);
  }
}

export async function loginCallback(req, res, next) {
  try {
    const { code } = req.query;
    const tokenSet = await handleCallback(code, req.session.code_verifier);
    req.session.tokens = tokenSet;
    res.json({ message: 'Login success', tokenSet });
  } catch (err) {
    next(err);
  }
}

export async function refresh(req, res, next) {
  try {
    const { refresh_token } = req.body;
    const newToken = await refreshToken(refresh_token);
    res.json(newToken);
  } catch (err) {
    next(err);
  }
}

export async function logout(req, res) {
  req.session = null;
  res.json({ message: 'Logged out' });
}
