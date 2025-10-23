import dotenv from 'dotenv';
dotenv.config();

import { provider } from './src/config/oidc.js';  // server OIDC
import app from './src/app.js';                   // app Express chính
import { connectDB } from './src/config/database.js';

const PORT = process.env.PORT || 4000;

// Kết nối DB
connectDB();

// Mount provider vào Express
app.use('/', provider.callback());  // <— thêm dòng này để gắn các route OIDC chuẩn

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  console.log(`🔐 OIDC well-known: http://localhost:${PORT}/.well-known/openid-configuration`);
});
