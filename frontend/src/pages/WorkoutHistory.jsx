import Navbar from '../components/layout/Navbar';
import { History, Calendar, Target, Clock, Filter, ChevronDown } from 'lucide-react';
import { EXERCISES } from '../utils/constants';
import { useState } from 'react';

const demoHistory = [
  { id: 1, exercise: 'squat', reps: 30, correctReps: 26, incorrectReps: 4, formScore: 87, safetyScore: 92, duration: 720, date: '2026-08-17T10:30:00', sets: 3 },
  { id: 2, exercise: 'pushup', reps: 25, correctReps: 20, incorrectReps: 5, formScore: 80, safetyScore: 88, duration: 600, date: '2026-08-16T09:15:00', sets: 3 },
  { id: 3, exercise: 'plank', reps: 1, correctReps: 1, incorrectReps: 0, formScore: 91, safetyScore: 95, duration: 300, date: '2026-08-16T09:30:00', sets: 3 },
  { id: 4, exercise: 'squat', reps: 20, correctReps: 18, incorrectReps: 2, formScore: 85, safetyScore: 90, duration: 480, date: '2026-08-14T17:00:00', sets: 2 },
  { id: 5, exercise: 'pushup', reps: 30, correctReps: 27, incorrectReps: 3, formScore: 90, safetyScore: 93, duration: 660, date: '2026-08-13T08:00:00', sets: 3 },
  { id: 6, exercise: 'squat', reps: 15, correctReps: 12, incorrectReps: 3, formScore: 75, safetyScore: 82, duration: 360, date: '2026-08-11T18:30:00', sets: 2 },
  { id: 7, exercise: 'plank', reps: 1, correctReps: 1, incorrectReps: 0, formScore: 88, safetyScore: 94, duration: 240, date: '2026-08-10T07:30:00', sets: 2 },
];

export default function WorkoutHistory() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? demoHistory : demoHistory.filter(w => w.exercise === filter);

  const formatDuration = (s) => `${Math.floor(s / 60)}m ${s % 60}s`;
  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto page-enter">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold font-display text-white flex items-center gap-2">
              <History className="w-6 h-6 text-primary-400" />
              Workout History
            </h1>
            <p className="text-dark-400 text-sm mt-1">{filtered.length} workouts recorded</p>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-dark-400" />
            <select value={filter} onChange={(e) => setFilter(e.target.value)}
              className="glass rounded-lg px-3 py-2 text-sm text-white appearance-none cursor-pointer focus:ring-2 focus:ring-primary-500/40">
              <option value="all" className="bg-dark-900">All Exercises</option>
              {Object.values(EXERCISES).map(ex => (
                <option key={ex.id} value={ex.id} className="bg-dark-900">{ex.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {filtered.map((workout) => {
            const ex = Object.values(EXERCISES).find(e => e.id === workout.exercise);
            return (
              <div key={workout.id} className="glass rounded-2xl p-5 card-hover">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-2xl shrink-0">
                    {ex?.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-bold text-white">{ex?.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-dark-400">
                        <Calendar className="w-3 h-3" />
                        {formatDate(workout.date)}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      <div>
                        <div className="text-xs text-dark-500">Reps</div>
                        <div className="text-sm font-bold text-white">{workout.reps}</div>
                      </div>
                      <div>
                        <div className="text-xs text-dark-500">Correct</div>
                        <div className="text-sm font-bold text-emerald-400">{workout.correctReps}</div>
                      </div>
                      <div>
                        <div className="text-xs text-dark-500">Duration</div>
                        <div className="text-sm font-bold text-white flex items-center gap-1">
                          <Clock className="w-3 h-3 text-dark-400" />
                          {formatDuration(workout.duration)}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-dark-500">Form</div>
                        <div className={`text-sm font-bold ${
                          workout.formScore >= 85 ? 'text-emerald-400' :
                          workout.formScore >= 70 ? 'text-primary-400' : 'text-coral-400'
                        }`}>{workout.formScore}%</div>
                      </div>
                      <div>
                        <div className="text-xs text-dark-500">Safety</div>
                        <div className={`text-sm font-bold ${
                          workout.safetyScore >= 85 ? 'text-emerald-400' :
                          workout.safetyScore >= 70 ? 'text-primary-400' : 'text-coral-400'
                        }`}>{workout.safetyScore}%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
