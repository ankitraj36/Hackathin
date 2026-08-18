import { Router } from 'express';
import { getProfile, updateProfile, getAthletes } from '../controllers/userController.js';
import protect from '../middleware/auth.js';
import { roleCheck } from '../middleware/roleCheck.js';

const router = Router();

// All user routes require authentication
router.use(protect);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/athletes', roleCheck('coach', 'admin'), getAthletes);

export default router;
