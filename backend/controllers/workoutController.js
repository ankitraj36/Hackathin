import { body, validationResult } from 'express-validator';
import Workout from '../models/Workout.js';

// ── Validation Rules ───────────────────────────────────
export const workoutValidation = [
  body('exercise')
    .isIn(['squat', 'pushup', 'plank'])
    .withMessage('Exercise must be squat, pushup, or plank'),
  body('reps').isInt({ min: 0 }).withMessage('Reps must be a non-negative integer'),
  body('duration').isInt({ min: 0 }).withMessage('Duration must be a non-negative integer'),
];

// ── POST /api/workouts ────────────────────────────────
export const createWorkout = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const {
      exercise, reps, correctReps, incorrectReps,
      sets, duration, formScore, safetyScore, feedback, notes,
    } = req.body;

    const workout = await Workout.create({
      user: req.user._id,
      exercise,
      reps,
      correctReps: correctReps || 0,
      incorrectReps: incorrectReps || 0,
      sets: sets || 1,
      duration,
      formScore,
      safetyScore,
      feedback: feedback || [],
      notes,
    });

    res.status(201).json({ workout, message: 'Workout saved successfully' });
  } catch (error) {
    console.error('CreateWorkout error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ── GET /api/workouts ─────────────────────────────────
export const getWorkouts = async (req, res) => {
  try {
    const { exercise, limit = 20, page = 1 } = req.query;
    const filter = { user: req.user._id };

    if (exercise) filter.exercise = exercise;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [workouts, total] = await Promise.all([
      Workout.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Workout.countDocuments(filter),
    ]);

    res.json({
      workouts,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    console.error('GetWorkouts error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ── GET /api/workouts/:id ─────────────────────────────
export const getWorkoutById = async (req, res) => {
  try {
    const workout = await Workout.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!workout) {
      return res.status(404).json({ message: 'Workout not found' });
    }

    res.json({ workout });
  } catch (error) {
    console.error('GetWorkoutById error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
