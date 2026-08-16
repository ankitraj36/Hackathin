import { useState, useRef, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import {
  Camera, CameraOff, Play, Pause, Square, RotateCcw, Settings,
  AlertTriangle, CheckCircle2, Info, Droplets, Timer, Zap,
  Target, Shield, Activity, ChevronDown, X,
} from 'lucide-react';
import { EXERCISES, DETECTION_THRESHOLDS, SAFETY_CONFIG, AI_DISCLAIMER } from '../utils/constants';

// ---- Angle Calculation Utility ----
function calculateAngle(a, b, c) {
  const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
  let angle = Math.abs((radians * 180) / Math.PI);
  if (angle > 180) angle = 360 - angle;
  return angle;
}

// ---- Squat Detector ----
function detectSquat(landmarks, prevState) {
  const hip = landmarks[23] || landmarks[24];
  const knee = landmarks[25] || landmarks[26];
  const ankle = landmarks[27] || landmarks[28];
  const shoulder = landmarks[11] || landmarks[12];

  if (!hip || !knee || !ankle || !shoulder) return { ...prevState, feedback: ['Unable to detect body position'] };

  const kneeAngle = calculateAngle(hip, knee, ankle);
  const backAngle = calculateAngle(shoulder, hip, knee);
  const thresholds = DETECTION_THRESHOLDS.squat;

  let state = prevState.exerciseState || 'standing';
  let reps = prevState.reps || 0;
  let correctReps = prevState.correctReps || 0;
  let incorrectReps = prevState.incorrectReps || 0;
  let feedback = [];
  let formIssues = [];
  let repCompleted = false;

  // State machine
  if (state === 'standing' && kneeAngle < thresholds.standingAngle) {
    state = 'descending';
  } else if (state === 'descending' && kneeAngle <= thresholds.bottomAngle) {
    state = 'bottom';
  } else if (state === 'bottom' && kneeAngle > thresholds.bottomAngle + 10) {
    state = 'ascending';
  } else if (state === 'ascending' && kneeAngle >= thresholds.standingAngle) {
    state = 'standing';
    reps += 1;
    repCompleted = true;
  }

  // Form checks
  if (backAngle < thresholds.backAngleMin) {
    formIssues.push('lean');
    feedback.push('Keep your back straighter');
  }
  if (state === 'bottom' && kneeAngle > thresholds.bottomAngle + 20) {
    formIssues.push('depth');
    feedback.push('Try to go deeper in your squat');
  }
  if (feedback.length === 0 && (state === 'bottom' || state === 'ascending')) {
    feedback.push('Good form! Keep it up');
  }

  if (repCompleted) {
    if (formIssues.length === 0) correctReps += 1;
    else incorrectReps += 1;
  }

  const formScore = reps > 0 ? Math.round((correctReps / reps) * 100) : 100;

  return {
    exerciseState: state, reps, correctReps, incorrectReps,
    kneeAngle: Math.round(kneeAngle), backAngle: Math.round(backAngle),
    feedback, formScore, formIssues,
  };
}

// ---- Push-up Detector ----
function detectPushup(landmarks, prevState) {
  const shoulder = landmarks[11] || landmarks[12];
  const elbow = landmarks[13] || landmarks[14];
  const wrist = landmarks[15] || landmarks[16];
  const hip = landmarks[23] || landmarks[24];

  if (!shoulder || !elbow || !wrist || !hip) return { ...prevState, feedback: ['Unable to detect body position'] };

  const elbowAngle = calculateAngle(shoulder, elbow, wrist);
  const bodyAngle = calculateAngle(shoulder, hip, { x: hip.x, y: hip.y + 0.5 });
  const thresholds = DETECTION_THRESHOLDS.pushup;

  let state = prevState.exerciseState || 'up';
  let reps = prevState.reps || 0;
  let correctReps = prevState.correctReps || 0;
  let incorrectReps = prevState.incorrectReps || 0;
  let feedback = [];
  let formIssues = [];
  let repCompleted = false;

  if (state === 'up' && elbowAngle < thresholds.topAngle) {
    state = 'descending';
  } else if (state === 'descending' && elbowAngle <= thresholds.bottomAngle) {
    state = 'bottom';
  } else if (state === 'bottom' && elbowAngle > thresholds.bottomAngle + 10) {
    state = 'ascending';
  } else if (state === 'ascending' && elbowAngle >= thresholds.topAngle) {
    state = 'up';
    reps += 1;
    repCompleted = true;
  }

  if (Math.abs(bodyAngle - 180) > thresholds.bodyAlignmentThreshold) {
    formIssues.push('alignment');
    feedback.push('Keep your body in a straight line');
  }
  if (feedback.length === 0 && (state === 'bottom' || state === 'ascending')) {
    feedback.push('Great push-up form!');
  }

  if (repCompleted) {
    if (formIssues.length === 0) correctReps += 1;
    else incorrectReps += 1;
  }

  const formScore = reps > 0 ? Math.round((correctReps / reps) * 100) : 100;

  return {
    exerciseState: state, reps, correctReps, incorrectReps,
    elbowAngle: Math.round(elbowAngle), bodyAngle: Math.round(bodyAngle),
    feedback, formScore, formIssues,
  };
}

// ---- Plank Detector ----
function detectPlank(landmarks, prevState) {
  const shoulder = landmarks[11] || landmarks[12];
  const hip = landmarks[23] || landmarks[24];
  const knee = landmarks[25] || landmarks[26];
  const ankle = landmarks[27] || landmarks[28];

  if (!shoulder || !hip || !knee || !ankle) return { ...prevState, feedback: ['Unable to detect body position'] };

  const bodyAngle = calculateAngle(shoulder, hip, ankle);
  const hipAngle = calculateAngle(shoulder, hip, knee);
  const thresholds = DETECTION_THRESHOLDS.plank;

  let feedback = [];
  let formIssues = [];
  const isHolding = Math.abs(bodyAngle - 180) < thresholds.bodyAlignmentThreshold * 2;

  let holdTime = prevState.holdTime || 0;
  let state = prevState.exerciseState || 'waiting';

  if (isHolding) {
    state = 'holding';
    holdTime = prevState.holdStartTime 
      ? Math.round((Date.now() - prevState.holdStartTime) / 1000)
      : 0;
  } else if (state === 'holding') {
    state = 'resting';
  }

  const hipSag = hip.y > ((shoulder.y + ankle.y) / 2) + 0.02;
  const hipPike = hip.y < ((shoulder.y + ankle.y) / 2) - 0.03;

  if (hipSag) {
    formIssues.push('sag');
    feedback.push('Lift your hips — they are sagging');
  }
  if (hipPike) {
    formIssues.push('pike');
    feedback.push('Lower your hips — they are too high');
  }
  if (formIssues.length === 0 && isHolding) {
    feedback.push('Great plank form! Hold steady');
  }

  const formScore = formIssues.length === 0 ? 95 : Math.max(50, 95 - formIssues.length * 15);

  return {
    exerciseState: state,
    reps: isHolding ? 1 : (prevState.reps || 0),
    correctReps: formIssues.length === 0 ? 1 : 0,
    incorrectReps: formIssues.length > 0 ? 1 : 0,
    holdTime,
    holdStartTime: state === 'holding' && !prevState.holdStartTime ? Date.now() : prevState.holdStartTime,
    bodyAngle: Math.round(bodyAngle),
    feedback, formScore, formIssues,
  };
}

// ---- Safety Analyzer ----
function analyzeSafety(exerciseData, sessionData) {
  let safetyScore = 100;
  let warnings = [];

  const { reps, formScore, formIssues } = exerciseData;
  const { duration, consecutiveReps, lastRestTime } = sessionData;

  if (formScore < SAFETY_CONFIG.formScoreWarningThreshold) {
    safetyScore -= 20;
    warnings.push({ type: 'warning', message: 'Form quality is decreasing. Consider taking a rest.' });
  }

  if (reps >= SAFETY_CONFIG.maxContinuousReps) {
    safetyScore -= 15;
    warnings.push({ type: 'warning', message: 'High rep count without rest. Take a short break.' });
  }

  if (reps > 0 && reps % SAFETY_CONFIG.restReminderAfterReps === 0 && reps !== (sessionData.lastRestRemindedAt || 0)) {
    warnings.push({ type: 'info', message: 'Consider a short rest between sets.' });
  }

  const durationMin = duration / 60;
  if (durationMin >= SAFETY_CONFIG.hydrationReminderMinutes && durationMin % SAFETY_CONFIG.hydrationReminderMinutes < 0.5) {
    warnings.push({ type: 'info', message: 'Stay hydrated! Time for a water break.' });
  }

  if (durationMin >= SAFETY_CONFIG.maxWorkoutDurationMinutes) {
    safetyScore -= 25;
    warnings.push({ type: 'warning', message: 'Extended workout duration. Consider ending your session.' });
  }

  return { safetyScore: Math.max(0, safetyScore), warnings };
}

// ---- Skeleton Drawing ----
const POSE_CONNECTIONS = [
  [11, 12], [11, 13], [13, 15], [12, 14], [14, 16],
  [11, 23], [12, 24], [23, 24], [23, 25], [24, 26],
  [25, 27], [26, 28], [27, 29], [28, 30], [29, 31], [30, 32],
];

function drawSkeleton(ctx, landmarks, width, height) {
  if (!landmarks || landmarks.length === 0) return;

  ctx.clearRect(0, 0, width, height);

  // Draw connections
  ctx.strokeStyle = 'rgba(51, 132, 255, 0.7)';
  ctx.lineWidth = 3;
  for (const [i, j] of POSE_CONNECTIONS) {
    const a = landmarks[i];
    const b = landmarks[j];
    if (a && b && a.visibility > 0.5 && b.visibility > 0.5) {
      ctx.beginPath();
      ctx.moveTo(a.x * width, a.y * height);
      ctx.lineTo(b.x * width, b.y * height);
      ctx.stroke();
    }
  }

  // Draw landmarks
  for (const lm of landmarks) {
    if (lm && lm.visibility > 0.5) {
      ctx.fillStyle = 'rgba(16, 185, 129, 0.9)';
      ctx.beginPath();
      ctx.arc(lm.x * width, lm.y * height, 5, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }
}

export default function AICoach() {
  const [searchParams] = useSearchParams();
  const [selectedExercise, setSelectedExercise] = useState(searchParams.get('exercise') || 'squat');
  const [isRunning, setIsRunning] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const poseLandmarkerRef = useRef(null);
  const animationFrameRef = useRef(null);

  const [exerciseData, setExerciseData] = useState({
    exerciseState: 'standing', reps: 0, correctReps: 0, incorrectReps: 0,
    formScore: 100, feedback: [], formIssues: [],
  });
  const [safetyData, setSafetyData] = useState({ safetyScore: 100, warnings: [] });
  const [sessionData, setSessionData] = useState({
    startTime: null, duration: 0, consecutiveReps: 0, lastRestTime: 0,
  });
  const [landmarks, setLandmarks] = useState(null);

  // Timer
  useEffect(() => {
    let interval;
    if (isRunning && sessionData.startTime) {
      interval = setInterval(() => {
        setSessionData(prev => ({
          ...prev,
          duration: Math.floor((Date.now() - prev.startTime) / 1000),
        }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, sessionData.startTime]);

  // Start camera
  const startCamera = useCallback(async () => {
    try {
      setCameraError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: 'user' },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraActive(true);
    } catch (err) {
      setCameraError('Camera access denied. Please enable camera permissions.');
      console.error('Camera error:', err);
    }
  }, []);

  // Stop camera
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    setCameraActive(false);
    setIsRunning(false);
  }, []);

  // Initialize MediaPipe
  const initPoseDetection = useCallback(async () => {
    try {
      const { PoseLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
      const vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
      );
      const poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',
          delegate: 'GPU',
        },
        runningMode: 'VIDEO',
        numPoses: 1,
      });
      poseLandmarkerRef.current = poseLandmarker;
      return true;
    } catch (err) {
      console.error('MediaPipe init error:', err);
      setCameraError('Failed to initialize pose detection. Please ensure you have a stable internet connection.');
      return false;
    }
  }, []);

  // Detection loop
  const runDetection = useCallback(() => {
    if (!poseLandmarkerRef.current || !videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (video.readyState >= 2) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      try {
        const result = poseLandmarkerRef.current.detectForVideo(video, performance.now());

        if (result.landmarks && result.landmarks.length > 0) {
          const lms = result.landmarks[0];
          setLandmarks(lms);
          drawSkeleton(ctx, lms, canvas.width, canvas.height);

          // Run exercise detection
          setExerciseData(prev => {
            let newData;
            switch (selectedExercise) {
              case 'pushup':
                newData = detectPushup(lms, prev);
                break;
              case 'plank':
                newData = detectPlank(lms, prev);
                break;
              default:
                newData = detectSquat(lms, prev);
            }
            return newData;
          });
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      } catch {
        // Continue on detection errors
      }
    }

    animationFrameRef.current = requestAnimationFrame(runDetection);
  }, [selectedExercise]);

  // Start workout
  const startWorkout = useCallback(async () => {
    if (!cameraActive) await startCamera();

    const initialized = poseLandmarkerRef.current || await initPoseDetection();
    if (!initialized) return;

    setExerciseData({
      exerciseState: selectedExercise === 'pushup' ? 'up' : 'standing',
      reps: 0, correctReps: 0, incorrectReps: 0,
      formScore: 100, feedback: [], formIssues: [],
    });
    setSafetyData({ safetyScore: 100, warnings: [] });
    setSessionData({ startTime: Date.now(), duration: 0, consecutiveReps: 0, lastRestTime: 0 });
    setIsRunning(true);

    animationFrameRef.current = requestAnimationFrame(runDetection);
  }, [cameraActive, startCamera, initPoseDetection, runDetection, selectedExercise]);

  // Pause / Resume
  const togglePause = useCallback(() => {
    if (isRunning) {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      setIsRunning(false);
    } else {
      setIsRunning(true);
      animationFrameRef.current = requestAnimationFrame(runDetection);
    }
  }, [isRunning, runDetection]);

  // Reset
  const resetWorkout = useCallback(() => {
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    setExerciseData({
      exerciseState: selectedExercise === 'pushup' ? 'up' : 'standing',
      reps: 0, correctReps: 0, incorrectReps: 0,
      formScore: 100, feedback: [], formIssues: [],
    });
    setSafetyData({ safetyScore: 100, warnings: [] });
    setSessionData({ startTime: null, duration: 0, consecutiveReps: 0, lastRestTime: 0 });
    setIsRunning(false);
  }, [selectedExercise]);

  // Update safety analysis
  useEffect(() => {
    if (isRunning) {
      const safety = analyzeSafety(exerciseData, sessionData);
      setSafetyData(safety);
    }
  }, [exerciseData.reps, exerciseData.formScore, sessionData.duration, isRunning]);

  // Cleanup
  useEffect(() => {
    return () => {
      stopCamera();
      if (poseLandmarkerRef.current) {
        poseLandmarkerRef.current.close();
      }
    };
  }, [stopCamera]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const exerciseInfo = Object.values(EXERCISES).find(e => e.id === selectedExercise);

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />

      <main className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto page-enter">
        {/* Disclaimer Banner */}
        {showDisclaimer && (
          <div className="mb-6 p-4 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-start gap-3">
            <Info className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-primary-200">{AI_DISCLAIMER}</p>
            </div>
            <button onClick={() => setShowDisclaimer(false)} className="text-dark-400 hover:text-white transition-colors shrink-0">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold font-display text-white flex items-center gap-2">
              <Camera className="w-6 h-6 text-primary-400" />
              AI Exercise Coach
            </h1>
            <p className="text-dark-400 text-sm mt-1">Real-time pose detection and form analysis</p>
          </div>

          {/* Exercise Selector */}
          <div className="flex items-center gap-2">
            {Object.values(EXERCISES).map((ex) => (
              <button
                key={ex.id}
                onClick={() => { setSelectedExercise(ex.id); resetWorkout(); }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  selectedExercise === ex.id
                    ? 'gradient-primary text-white shadow-lg shadow-primary-500/20'
                    : 'glass text-dark-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{ex.icon}</span>
                <span className="hidden sm:inline">{ex.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Camera Panel */}
          <div className="lg:col-span-2">
            <div className="glass rounded-2xl overflow-hidden">
              {/* Camera View */}
              <div className="relative aspect-video bg-dark-900">
                <video
                  ref={videoRef}
                  className="absolute inset-0 w-full h-full object-cover"
                  playsInline
                  muted
                  style={{ transform: 'scaleX(-1)' }}
                />
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ transform: 'scaleX(-1)' }}
                />

                {/* Camera not active overlay */}
                {!cameraActive && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-dark-900/90">
                    {cameraError ? (
                      <>
                        <CameraOff className="w-12 h-12 text-coral-400 mb-4" />
                        <p className="text-coral-300 text-sm text-center max-w-sm">{cameraError}</p>
                        <button onClick={startCamera} className="mt-4 px-6 py-2.5 rounded-xl gradient-primary text-white text-sm font-medium">
                          Retry
                        </button>
                      </>
                    ) : (
                      <>
                        <Camera className="w-12 h-12 text-dark-400 mb-4" />
                        <p className="text-dark-300 text-sm mb-4">Camera preview will appear here</p>
                        <button onClick={startCamera} className="px-6 py-2.5 rounded-xl gradient-primary text-white text-sm font-medium hover:shadow-lg hover:shadow-primary-500/30 transition-all">
                          Enable Camera
                        </button>
                      </>
                    )}
                  </div>
                )}

                {/* Status Badge */}
                {isRunning && (
                  <div className="absolute top-4 left-4 flex items-center gap-2 glass px-3 py-1.5 rounded-full">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-medium text-emerald-300">Live</span>
                  </div>
                )}

                {/* Timer */}
                {sessionData.startTime && (
                  <div className="absolute top-4 right-4 glass px-3 py-1.5 rounded-full">
                    <span className="text-sm font-mono font-bold text-white">{formatTime(sessionData.duration)}</span>
                  </div>
                )}

                {/* Exercise State */}
                {isRunning && (
                  <div className="absolute bottom-4 left-4 glass px-3 py-1.5 rounded-lg">
                    <span className="text-xs text-dark-400">State: </span>
                    <span className="text-xs font-medium text-white capitalize">{exerciseData.exerciseState}</span>
                  </div>
                )}

                {/* Rep Counter */}
                {isRunning && (
                  <div className="absolute bottom-4 right-4 glass px-4 py-2 rounded-xl text-center">
                    <div className="text-3xl font-black font-display text-white">{exerciseData.reps}</div>
                    <div className="text-[10px] text-dark-400 uppercase tracking-wider">Reps</div>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="p-4 flex items-center justify-center gap-3">
                {!isRunning ? (
                  <button
                    onClick={startWorkout}
                    className="flex items-center gap-2 px-8 py-3 rounded-xl gradient-primary text-white font-semibold text-sm
                             hover:shadow-lg hover:shadow-primary-500/30 transition-all"
                  >
                    <Play className="w-5 h-5" />
                    Start Workout
                  </button>
                ) : (
                  <>
                    <button onClick={togglePause}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl glass text-white font-medium text-sm hover:bg-white/5 transition-all">
                      <Pause className="w-4 h-4" />
                      Pause
                    </button>
                    <button onClick={() => { resetWorkout(); stopCamera(); }}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-coral-500/15 text-coral-300 font-medium text-sm hover:bg-coral-500/25 transition-all">
                      <Square className="w-4 h-4" />
                      Stop
                    </button>
                  </>
                )}
                <button onClick={resetWorkout}
                  className="p-3 rounded-xl glass text-dark-300 hover:text-white hover:bg-white/5 transition-all">
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Stats Panel */}
          <div className="space-y-4">
            {/* Exercise Info */}
            <div className="glass rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{exerciseInfo?.icon}</span>
                <div>
                  <h3 className="text-lg font-bold text-white font-display">{exerciseInfo?.name}</h3>
                  <p className="text-xs text-dark-400">{exerciseInfo?.difficulty}</p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/3 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold font-display text-white">{exerciseData.reps}</div>
                  <div className="text-[10px] text-dark-400 uppercase">Total Reps</div>
                </div>
                <div className="bg-white/3 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold font-display text-emerald-400">{exerciseData.correctReps}</div>
                  <div className="text-[10px] text-dark-400 uppercase">Correct</div>
                </div>
                <div className="bg-white/3 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold font-display text-coral-400">{exerciseData.incorrectReps}</div>
                  <div className="text-[10px] text-dark-400 uppercase">Incorrect</div>
                </div>
                <div className="bg-white/3 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold font-display text-white">
                    {selectedExercise === 'plank' ? `${exerciseData.holdTime || 0}s` : formatTime(sessionData.duration)}
                  </div>
                  <div className="text-[10px] text-dark-400 uppercase">
                    {selectedExercise === 'plank' ? 'Hold Time' : 'Duration'}
                  </div>
                </div>
              </div>
            </div>

            {/* Scores */}
            <div className="glass rounded-2xl p-5">
              <h4 className="text-sm font-semibold text-white mb-4">Scores</h4>
              <div className="space-y-4">
                {/* Form Score */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-primary-400" />
                      <span className="text-sm text-dark-200">Form Score</span>
                    </div>
                    <span className={`text-sm font-bold ${
                      exerciseData.formScore >= 80 ? 'text-emerald-400' :
                      exerciseData.formScore >= 60 ? 'text-primary-400' : 'text-coral-400'
                    }`}>{exerciseData.formScore}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-dark-800">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        exerciseData.formScore >= 80 ? 'bg-emerald-500' :
                        exerciseData.formScore >= 60 ? 'bg-primary-500' : 'bg-coral-500'
                      }`}
                      style={{ width: `${exerciseData.formScore}%` }}
                    />
                  </div>
                </div>

                {/* Safety Score */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-emerald-400" />
                      <span className="text-sm text-dark-200">Safety Score</span>
                    </div>
                    <span className={`text-sm font-bold ${
                      safetyData.safetyScore >= 80 ? 'text-emerald-400' :
                      safetyData.safetyScore >= 60 ? 'text-primary-400' : 'text-coral-400'
                    }`}>{safetyData.safetyScore}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-dark-800">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        safetyData.safetyScore >= 80 ? 'bg-emerald-500' :
                        safetyData.safetyScore >= 60 ? 'bg-primary-500' : 'bg-coral-500'
                      }`}
                      style={{ width: `${safetyData.safetyScore}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Live Feedback */}
            <div className="glass rounded-2xl p-5">
              <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary-400" />
                Live Feedback
              </h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {exerciseData.feedback.length > 0 ? (
                  exerciseData.feedback.map((fb, i) => (
                    <div key={i} className={`flex items-start gap-2 p-2.5 rounded-lg text-sm ${
                      fb.includes('Good') || fb.includes('Great')
                        ? 'bg-emerald-500/10 text-emerald-300'
                        : 'bg-coral-500/10 text-coral-300'
                    }`}>
                      {fb.includes('Good') || fb.includes('Great')
                        ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        : <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />}
                      <span>{fb}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-dark-500 text-center py-4">
                    Start your workout to receive real-time feedback
                  </p>
                )}
              </div>
            </div>

            {/* Safety Warnings */}
            {safetyData.warnings.length > 0 && (
              <div className="glass rounded-2xl p-5">
                <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-coral-400" />
                  Safety Alerts
                </h4>
                <div className="space-y-2">
                  {safetyData.warnings.map((w, i) => (
                    <div key={i} className={`p-2.5 rounded-lg text-sm ${
                      w.type === 'warning' ? 'bg-coral-500/10 text-coral-300' : 'bg-primary-500/10 text-primary-300'
                    }`}>
                      {w.message}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
