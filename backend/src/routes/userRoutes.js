import express from 'express';
import auth from '../middleware/auth.js';
import {
  getProfile,
  updateProfile,
  updateSettings,
  addSleepLog,
} from '../controllers/userController.js';

const router = express.Router();

router.use(auth);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.put('/settings', updateSettings);
router.post('/sleep', addSleepLog);

export default router;
