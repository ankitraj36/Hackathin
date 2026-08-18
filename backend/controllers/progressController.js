import Workout from '../models/Workout.js';

// ── GET /api/progress ─────────────────────────────────
export const getProgress = async (req, res) => {
  try {
    const userId = req.user._id;

    // Overall stats
    const workouts = await Workout.find({ user: userId }).sort({ createdAt: -1 });

    const totalWorkouts = workouts.length;
    if (totalWorkouts === 0) {
      return res.json({
        totalWorkouts: 0,
        totalReps: 0,
        totalDuration: 0,
        averageFormScore: 0,
        averageSafetyScore: 0,
        exerciseBreakdown: {},
        recentWorkouts: [],
        weeklyTrend: [],
      });
    }

    const totalReps = workouts.reduce((sum, w) => sum + w.reps, 0);
    const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);

    const formScores = workouts.filter((w) => w.formScore != null).map((w) => w.formScore);
    const safetyScores = workouts.filter((w) => w.safetyScore != null).map((w) => w.safetyScore);

    const averageFormScore =
      formScores.length > 0
        ? Math.round(formScores.reduce((a, b) => a + b, 0) / formScores.length)
        : 0;

    const averageSafetyScore =
      safetyScores.length > 0
        ? Math.round(safetyScores.reduce((a, b) => a + b, 0) / safetyScores.length)
        : 0;

    // Per-exercise breakdown
    const exerciseBreakdown = {};
    for (const w of workouts) {
      if (!exerciseBreakdown[w.exercise]) {
        exerciseBreakdown[w.exercise] = {
          totalReps: 0,
          correctReps: 0,
          incorrectReps: 0,
          totalDuration: 0,
          sessionCount: 0,
        };
      }
      const entry = exerciseBreakdown[w.exercise];
      entry.totalReps += w.reps;
      entry.correctReps += w.correctReps || 0;
      entry.incorrectReps += w.incorrectReps || 0;
      entry.totalDuration += w.duration;
      entry.sessionCount += 1;
    }

    // Weekly trend (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const weeklyWorkouts = workouts.filter((w) => w.createdAt >= sevenDaysAgo);
    const weeklyTrend = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      const dayWorkouts = weeklyWorkouts.filter(
        (w) => w.createdAt.toISOString().split('T')[0] === dateStr,
      );

      weeklyTrend.push({
        date: dateStr,
        workouts: dayWorkouts.length,
        reps: dayWorkouts.reduce((sum, w) => sum + w.reps, 0),
        duration: dayWorkouts.reduce((sum, w) => sum + w.duration, 0),
      });
    }

    res.json({
      totalWorkouts,
      totalReps,
      totalDuration,
      averageFormScore,
      averageSafetyScore,
      exerciseBreakdown,
      recentWorkouts: workouts.slice(0, 5),
      weeklyTrend,
    });
  } catch (error) {
    console.error('GetProgress error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ── GET /api/analytics ────────────────────────────────
export const getAnalytics = async (req, res) => {
  try {
    const userId = req.user._id;
    const { days = 30 } = req.query;

    const since = new Date();
    since.setDate(since.getDate() - parseInt(days));

    const workouts = await Workout.find({
      user: userId,
      createdAt: { $gte: since },
    }).sort({ createdAt: 1 });

    // Form score over time
    const formTrend = workouts
      .filter((w) => w.formScore != null)
      .map((w) => ({
        date: w.createdAt.toISOString().split('T')[0],
        exercise: w.exercise,
        formScore: w.formScore,
        safetyScore: w.safetyScore,
      }));

    // Totals per exercise
    const exerciseTotals = {};
    for (const w of workouts) {
      if (!exerciseTotals[w.exercise]) {
        exerciseTotals[w.exercise] = { reps: 0, duration: 0, sessions: 0 };
      }
      exerciseTotals[w.exercise].reps += w.reps;
      exerciseTotals[w.exercise].duration += w.duration;
      exerciseTotals[w.exercise].sessions += 1;
    }

    res.json({
      period: `${days} days`,
      totalSessions: workouts.length,
      formTrend,
      exerciseTotals,
    });
  } catch (error) {
    console.error('GetAnalytics error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
