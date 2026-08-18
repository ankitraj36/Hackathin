import User from '../models/User.js';

// ── GET /api/users/profile ────────────────────────────
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ user });
  } catch (error) {
    console.error('GetProfile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ── PUT /api/users/profile ────────────────────────────
export const updateProfile = async (req, res) => {
  try {
    const allowedFields = ['name', 'age', 'fitnessLevel', 'preferredSport', 'height', 'weight', 'profileImage'];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user, message: 'Profile updated successfully' });
  } catch (error) {
    console.error('UpdateProfile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ── GET /api/users/athletes  (Coach-only) ─────────────
export const getAthletes = async (req, res) => {
  try {
    const athletes = await User.find({ role: 'user' })
      .select('name email age fitnessLevel preferredSport createdAt')
      .sort({ createdAt: -1 });

    res.json({ athletes, count: athletes.length });
  } catch (error) {
    console.error('GetAthletes error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
