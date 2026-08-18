import { Router } from 'express';
import { getProgress, getAnalytics } from '../controllers/progressController.js';
import protect from '../middleware/auth.js';

const router = Router();

// All progress routes require authentication
router.use(protect);

router.get('/', getProgress);
router.get('/analytics', getAnalytics);

export default router;
