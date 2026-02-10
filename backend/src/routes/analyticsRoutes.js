import express from 'express';
import auth from '../middleware/auth.js';
import {
  getDashboardStats,
  getWeeklyStats,
  getDistractionStats,
  getFocusTimeChart,
} from '../controllers/analyticsController.js';

const router = express.Router();

router.use(auth);

router.get('/dashboard', getDashboardStats);
router.get('/weekly', getWeeklyStats);
router.get('/distraction', getDistractionStats);
router.get('/focus-time', getFocusTimeChart);

export default router;
