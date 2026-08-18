import { Router } from 'express';
import { createWorkout, getWorkouts, getWorkoutById, workoutValidation } from '../controllers/workoutController.js';
import protect from '../middleware/auth.js';

const router = Router();

// All workout routes require authentication
router.use(protect);

router.post('/', workoutValidation, createWorkout);
router.get('/', getWorkouts);
router.get('/:id', getWorkoutById);

export default router;
