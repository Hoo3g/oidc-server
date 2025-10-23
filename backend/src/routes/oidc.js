import express from 'express';
import oidc from '../config/oidc.js';

const router = express.Router();
router.use('/', oidc.callback());
export default router;
