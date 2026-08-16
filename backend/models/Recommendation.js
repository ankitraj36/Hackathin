import mongoose from 'mongoose';

const recommendationSchema = new mongoose.Schema({
  coach: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  athlete: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  message: {
    type: String,
    required: [true, 'Recommendation message is required'],
    maxlength: 1000,
  },
  read: { type: Boolean, default: false },
}, {
  timestamps: true,
});

const Recommendation = mongoose.model('Recommendation', recommendationSchema);
export default Recommendation;
