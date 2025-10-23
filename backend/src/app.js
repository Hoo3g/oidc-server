import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/user.js';
import oidcRoutes from './routes/oidc.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/auth', authRoutes);
app.use('/user', userRoutes);
app.use('/oidc', oidcRoutes);
app.get('/', (req, res) => {
  res.send('OIDC Provider is running 🚀');
});
app.use(errorHandler);
export default app;
