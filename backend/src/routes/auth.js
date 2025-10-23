import express from 'express';
import * as auth from '../controllers/authController.js';
const router = express.Router();

router.post('/signup', auth.signup);
router.get('/login', auth.loginRedirect);
router.get('/callback', auth.loginCallback);
router.post('/refresh', auth.refresh);
router.post('/logout', auth.logout);

export default router;
