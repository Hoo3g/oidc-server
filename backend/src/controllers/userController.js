import { updatePassword, updateProfile } from '../services/userService.js';

export async function changePassword(req, res, next) {
  try {
    const { userId, newPassword } = req.body;
    await updatePassword(userId, newPassword);
    res.json({ message: 'Password updated' });
  } catch (err) {
    next(err);
  }
}

export async function settings(req, res, next) {
  try {
    const { userId, name } = req.body;
    const updated = await updateProfile(userId, name);
    res.json(updated);
  } catch (err) {
    next(err);
  }
}
