import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import {
  Dumbbell, Play, Pause, Square, Timer, Plus, Minus,
  ChevronRight, CheckCircle2, Clock, Target, Flame,
} from 'lucide-react';
import { EXERCISES } from '../utils/constants';

export default function Workouts() {
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [sets, setSets] = useState(3);
  const [repsPerSet, setRepsPerSet] = useState(10);
  const [restSeconds, setRestSeconds] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [currentSet, setCurrentSet] = useState(1);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [completedWorkouts, setCompletedWorkouts] = useState([]);

  // Timer logic
  useState(() => {
    let interval;
    if (isActive && !isResting) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev + 1);
      }, 1000);
    } else if (isResting) {
      interval = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev <= 1) {
            setIsResting(false);
            setCurrentSet(s => s + 1);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  });

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const handleStartWorkout = () => {
    if (!selectedExercise) return;
    setIsActive(true);
    setCurrentSet(1);
    setTimerSeconds(0);
    setIsResting(false);
  };

  const handleCompleteSet = () => {
    if (currentSet >= sets) {
      // Workout complete
      const workout = {
        exercise: selectedExercise,
        sets,
        repsPerSet,
        duration: timerSeconds,
        date: new Date().toLocaleString(),
      };
      setCompletedWorkouts(prev => [workout, ...prev]);
      setIsActive(false);
      setSelectedExercise(null);
    } else {
      setIsResting(true);
      setTimerSeconds(restSeconds);
    }
  };

  const handleStop = () => {
    setIsActive(false);
    setCurrentSet(1);
    setTimerSeconds(0);
    setIsResting(false);
  };

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />

      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto page-enter">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold font-display text-white flex items-center gap-2">
              <Dumbbell className="w-6 h-6 text-primary-400" />
              Workouts
            </h1>
            <p className="text-dark-400 text-sm mt-1">Plan and track your exercise sessions</p>
          </div>
          <Link to="/ai-coach" className="flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-primary text-white text-sm font-medium hover:shadow-lg hover:shadow-primary-500/30 transition-all">
            <Play className="w-4 h-4" />
            AI Coach
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Exercise Selection */}
          <div className="lg:col-span-2 space-y-6">
            {!isActive ? (
              <>
                <div className="glass rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-white mb-4 font-display">Select Exercise</h3>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {Object.values(EXERCISES).map((ex) => (
                      <button
                        key={ex.id}
                        onClick={() => setSelectedExercise(ex.id)}
                        className={`p-5 rounded-xl text-left transition-all card-hover ${
                          selectedExercise === ex.id
                            ? 'bg-primary-500/15 border border-primary-500/30 shadow-lg shadow-primary-500/10'
                            : 'glass'
                        }`}
                      >
                        <span className="text-3xl mb-3 block">{ex.icon}</span>
                        <h4 className="font-bold text-white mb-1">{ex.name}</h4>
                        <p className="text-xs text-dark-400">{ex.difficulty}</p>
                        <div className="flex flex-wrap gap-1 mt-3">
                          {ex.muscles.slice(0, 2).map(m => (
                            <span key={m} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-dark-300">{m}</span>
                          ))}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {selectedExercise && (
                  <div className="glass rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-white mb-4 font-display">Configure Workout</h3>
                    <div className="grid sm:grid-cols-3 gap-6">
                      {/* Sets */}
                      <div className="text-center">
                        <label className="text-sm text-dark-400 mb-3 block">Sets</label>
                        <div className="flex items-center justify-center gap-3">
                          <button onClick={() => setSets(Math.max(1, sets - 1))}
                            className="w-10 h-10 rounded-lg glass flex items-center justify-center text-dark-300 hover:text-white transition-colors">
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-3xl font-bold font-display text-white w-12 text-center">{sets}</span>
                          <button onClick={() => setSets(Math.min(10, sets + 1))}
                            className="w-10 h-10 rounded-lg glass flex items-center justify-center text-dark-300 hover:text-white transition-colors">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Reps */}
                      <div className="text-center">
                        <label className="text-sm text-dark-400 mb-3 block">
                          {selectedExercise === 'plank' ? 'Seconds' : 'Reps / Set'}
                        </label>
                        <div className="flex items-center justify-center gap-3">
                          <button onClick={() => setRepsPerSet(Math.max(1, repsPerSet - (selectedExercise === 'plank' ? 10 : 1)))}
                            className="w-10 h-10 rounded-lg glass flex items-center justify-center text-dark-300 hover:text-white transition-colors">
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-3xl font-bold font-display text-white w-12 text-center">{repsPerSet}</span>
                          <button onClick={() => setRepsPerSet(repsPerSet + (selectedExercise === 'plank' ? 10 : 1))}
                            className="w-10 h-10 rounded-lg glass flex items-center justify-center text-dark-300 hover:text-white transition-colors">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Rest */}
                      <div className="text-center">
                        <label className="text-sm text-dark-400 mb-3 block">Rest (sec)</label>
                        <div className="flex items-center justify-center gap-3">
                          <button onClick={() => setRestSeconds(Math.max(15, restSeconds - 15))}
                            className="w-10 h-10 rounded-lg glass flex items-center justify-center text-dark-300 hover:text-white transition-colors">
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-3xl font-bold font-display text-white w-12 text-center">{restSeconds}</span>
                          <button onClick={() => setRestSeconds(Math.min(180, restSeconds + 15))}
                            className="w-10 h-10 rounded-lg glass flex items-center justify-center text-dark-300 hover:text-white transition-colors">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <button onClick={handleStartWorkout}
                      className="mt-6 w-full py-3.5 rounded-xl gradient-primary text-white font-semibold text-sm
                               hover:shadow-lg hover:shadow-primary-500/30 transition-all flex items-center justify-center gap-2">
                      <Play className="w-5 h-5" />
                      Start Workout
                    </button>
                  </div>
                )}
              </>
            ) : (
              /* Active Workout */
              <div className="glass rounded-2xl p-8 text-center">
                <span className="text-5xl mb-4 block">{Object.values(EXERCISES).find(e => e.id === selectedExercise)?.icon}</span>
                <h2 className="text-2xl font-bold font-display text-white mb-2">
                  {Object.values(EXERCISES).find(e => e.id === selectedExercise)?.name}
                </h2>

                {isResting ? (
                  <>
                    <p className="text-primary-300 text-lg mb-6">Rest Period</p>
                    <div className="text-6xl font-black font-display text-primary-400 mb-6">{formatTime(timerSeconds)}</div>
                    <p className="text-dark-400">Next: Set {currentSet + 1} of {sets}</p>
                  </>
                ) : (
                  <>
                    <p className="text-dark-300 mb-2">Set {currentSet} of {sets}</p>
                    <div className="text-6xl font-black font-display text-white mb-2">{formatTime(timerSeconds)}</div>
                    <p className="text-dark-400 mb-6">
                      {selectedExercise === 'plank' ? `Hold for ${repsPerSet}s` : `${repsPerSet} reps`}
                    </p>
                    <div className="flex justify-center gap-3">
                      <button onClick={handleCompleteSet}
                        className="px-8 py-3 rounded-xl gradient-emerald text-white font-semibold text-sm flex items-center gap-2 hover:shadow-lg transition-all">
                        <CheckCircle2 className="w-5 h-5" />
                        {currentSet >= sets ? 'Complete Workout' : 'Complete Set'}
                      </button>
                      <button onClick={handleStop}
                        className="px-6 py-3 rounded-xl bg-coral-500/15 text-coral-300 font-medium text-sm flex items-center gap-2 hover:bg-coral-500/25 transition-all">
                        <Square className="w-4 h-4" />
                        Stop
                      </button>
                    </div>
                  </>
                )}

                {/* Set Progress */}
                <div className="flex justify-center gap-2 mt-6">
                  {Array.from({ length: sets }, (_, i) => (
                    <div key={i} className={`w-8 h-2 rounded-full ${
                      i + 1 < currentSet ? 'bg-emerald-500' :
                      i + 1 === currentSet ? 'bg-primary-500' : 'bg-dark-700'
                    }`} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Today's Summary */}
            <div className="glass rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Flame className="w-4 h-4 text-coral-400" />
                Today's Summary
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/3 rounded-xl p-3 text-center">
                  <div className="text-xl font-bold text-white">{completedWorkouts.length}</div>
                  <div className="text-[10px] text-dark-400">Workouts</div>
                </div>
                <div className="bg-white/3 rounded-xl p-3 text-center">
                  <div className="text-xl font-bold text-white">
                    {completedWorkouts.reduce((acc, w) => acc + (w.sets * w.repsPerSet), 0)}
                  </div>
                  <div className="text-[10px] text-dark-400">Total Reps</div>
                </div>
              </div>
            </div>

            {/* Completed Workouts */}
            {completedWorkouts.length > 0 && (
              <div className="glass rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-white mb-3">Completed</h3>
                <div className="space-y-2">
                  {completedWorkouts.map((w, i) => {
                    const ex = Object.values(EXERCISES).find(e => e.id === w.exercise);
                    return (
                      <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-white/3">
                        <span className="text-lg">{ex?.icon}</span>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-white">{ex?.name}</p>
                          <p className="text-xs text-dark-400">{w.sets}×{w.repsPerSet} • {formatTime(w.duration)}</p>
                        </div>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Warm-up Reminder */}
            <div className="glass rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary-500/15 flex items-center justify-center shrink-0">
                  <Timer className="w-4 h-4 text-primary-400" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white">Warm Up First</h4>
                  <p className="text-xs text-dark-400 mt-1">
                    Always warm up for at least 5 minutes before exercising to reduce injury risk.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
