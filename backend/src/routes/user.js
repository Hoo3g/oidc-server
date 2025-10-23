import express from 'express';
import * as user from '../controllers/userController.js';
import auth from '../middleware/auth.js';

const router = express.Router();
router.post('/settings', auth, user.settings);
router.post('/changepassword', auth, user.changePassword);

export default router;
