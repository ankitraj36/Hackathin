// App-wide constants and configuration

export const APP_NAME = 'FitGuard AI';
export const APP_TAGLINE = 'Train Smarter. Move Safer.';
export const APP_DESCRIPTION = 'An AI-powered fitness and sports assistant that helps you improve exercise form, track performance, and train more safely.';

// API
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Exercise Types
export const EXERCISES = {
  SQUAT: {
    id: 'squat',
    name: 'Squat',
    icon: '🏋️',
    description: 'Lower body strength exercise targeting quads, glutes, and hamstrings.',
    muscles: ['Quadriceps', 'Glutes', 'Hamstrings', 'Core'],
    difficulty: 'Beginner',
    calories: 5, // per rep estimate
  },
  PUSHUP: {
    id: 'pushup',
    name: 'Push-up',
    icon: '💪',
    description: 'Upper body exercise targeting chest, shoulders, and triceps.',
    muscles: ['Chest', 'Shoulders', 'Triceps', 'Core'],
    difficulty: 'Beginner',
    calories: 4,
  },
  PLANK: {
    id: 'plank',
    name: 'Plank',
    icon: '🧘',
    description: 'Isometric core exercise that builds endurance and stability.',
    muscles: ['Core', 'Shoulders', 'Back', 'Glutes'],
    difficulty: 'Beginner',
    calories: 3, // per 30 seconds
  },
};

// Fitness Levels
export const FITNESS_LEVELS = [
  { value: 'beginner', label: 'Beginner', description: 'New to exercise' },
  { value: 'intermediate', label: 'Intermediate', description: '6+ months of regular exercise' },
  { value: 'advanced', label: 'Advanced', description: '2+ years of consistent training' },
  { value: 'athlete', label: 'Athlete', description: 'Competitive sports or training' },
];

// Sports
export const SPORTS = [
  'General Fitness', 'Running', 'Cricket', 'Football', 'Basketball',
  'Badminton', 'Tennis', 'Swimming', 'Yoga', 'Martial Arts',
  'Cycling', 'Weightlifting', 'Other',
];

// User Roles
export const ROLES = {
  USER: 'user',
  COACH: 'coach',
  ADMIN: 'admin',
};

// Safety Thresholds (configurable)
export const SAFETY_CONFIG = {
  maxContinuousReps: 30,
  maxWorkoutDurationMinutes: 90,
  restReminderAfterReps: 15,
  hydrationReminderMinutes: 15,
  formScoreWarningThreshold: 60,
  safetyScoreWarningThreshold: 50,
  warmupDurationSeconds: 60,
  cooldownDurationSeconds: 60,
};

// Exercise Detection Thresholds (configurable for testing)
export const DETECTION_THRESHOLDS = {
  squat: {
    standingAngle: 160,
    bottomAngle: 90,
    kneeValgusThreshold: 15,
    backAngleMin: 45,
    backAngleMax: 90,
  },
  pushup: {
    topAngle: 160,
    bottomAngle: 90,
    bodyAlignmentThreshold: 15,
    elbowFlareThreshold: 60,
  },
  plank: {
    bodyAlignmentThreshold: 10,
    hipSagThreshold: 15,
    hipPikeThreshold: 15,
    minDurationSeconds: 10,
  },
};

// Chart Colors
export const CHART_COLORS = {
  primary: '#3384ff',
  emerald: '#10b981',
  coral: '#ff5c3d',
  purple: '#8b5cf6',
  amber: '#f59e0b',
  dark: '#1a1b2e',
  gridLine: 'rgba(255,255,255,0.06)',
  text: '#878aa5',
};

// Navigation Links
export const NAV_LINKS = [
  { path: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { path: '/ai-coach', label: 'AI Coach', icon: 'Camera' },
  { path: '/workouts', label: 'Workouts', icon: 'Dumbbell' },
  { path: '/progress', label: 'Progress', icon: 'TrendingUp' },
  { path: '/history', label: 'History', icon: 'History' },
];

// Disclaimer
export const AI_DISCLAIMER = 'FitGuard AI provides fitness guidance based on computer vision analysis. It is NOT a medical diagnosis system and should not replace professional medical advice, diagnosis, or treatment. Always consult a healthcare professional before starting any exercise program.';
