import { Provider } from 'oidc-provider';
import prismaAdapter from '../services/oidcAdapter.js';
import env from './env.js';

const configuration = {
  adapter: prismaAdapter,
  clients: [
    {
      client_id: env.CLIENT_ID,
      client_secret: env.CLIENT_SECRET,
      redirect_uris: [env.REDIRECT_URI],
      grant_types: ['authorization_code', 'refresh_token'],
      response_types: ['code'],
    },
  ],
  features: {
    devInteractions: { enabled: false },
    revocation: { enabled: true },
    clientCredentials: { enabled: true },
  },
};

export const provider = new Provider(env.ISSUER_URL, configuration);

// ✅ thêm dòng này để cho phép import mặc định
export default provider;
