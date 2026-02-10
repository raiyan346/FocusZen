import express from 'express';
import auth from '../middleware/auth.js';
import {
  createSession,
  getSessions,
  updateSession,
  getTodayStats,
} from '../controllers/focusSessionController.js';

const router = express.Router();

router.use(auth);

router.get('/today-stats', getTodayStats);
router.get('/', getSessions);
router.post('/', createSession);
router.put('/:id', updateSession);

export default router;
