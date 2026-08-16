import mongoose from 'mongoose';

const workoutSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  exercise: {
    type: String,
    required: [true, 'Exercise is required'],
    enum: ['squat', 'pushup', 'plank'],
  },
  reps: { type: Number, required: true, min: 0 },
  correctReps: { type: Number, default: 0, min: 0 },
  incorrectReps: { type: Number, default: 0, min: 0 },
  sets: { type: Number, default: 1, min: 1 },
  duration: { type: Number, required: true, min: 0 }, // seconds
  formScore: { type: Number, min: 0, max: 100 },
  safetyScore: { type: Number, min: 0, max: 100 },
  feedback: [{ type: String }],
  notes: { type: String, maxlength: 500 },
}, {
  timestamps: true,
});

// Index for analytics queries
workoutSchema.index({ user: 1, createdAt: -1 });
workoutSchema.index({ user: 1, exercise: 1 });

const Workout = mongoose.model('Workout', workoutSchema);
export default Workout;
