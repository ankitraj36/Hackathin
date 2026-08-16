import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import {
  Activity, Camera, Dumbbell, TrendingUp, Shield, Flame, Clock,
  Target, Sparkles, ArrowRight, Calendar, ChevronRight, Zap,
  Award, BarChart3, Heart,
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar,
} from 'recharts';
import { CHART_COLORS, EXERCISES } from '../utils/constants';

// Demo data for dashboard
const weeklyData = [
  { day: 'Mon', formScore: 78, safetyScore: 85, reps: 45 },
  { day: 'Tue', formScore: 82, safetyScore: 88, reps: 52 },
  { day: 'Wed', formScore: 0, safetyScore: 0, reps: 0 },
  { day: 'Thu', formScore: 85, safetyScore: 90, reps: 60 },
  { day: 'Fri', formScore: 83, safetyScore: 87, reps: 48 },
  { day: 'Sat', formScore: 88, safetyScore: 92, reps: 55 },
  { day: 'Sun', formScore: 0, safetyScore: 0, reps: 0 },
];

const recentWorkouts = [
  { id: 1, exercise: 'Squat', reps: 30, correctReps: 26, formScore: 87, duration: '12 min', date: 'Today' },
  { id: 2, exercise: 'Push-up', reps: 25, correctReps: 20, formScore: 80, duration: '10 min', date: 'Yesterday' },
  { id: 3, exercise: 'Plank', reps: 1, correctReps: 1, formScore: 91, duration: '5 min', date: '2 days ago' },
  { id: 4, exercise: 'Squat', reps: 20, correctReps: 18, formScore: 85, duration: '8 min', date: '3 days ago' },
];

const aiRecommendations = [
  { icon: Target, text: 'Focus on keeping your knees aligned during squats', priority: 'high' },
  { icon: Flame, text: 'Increase push-up reps by 5 this week', priority: 'medium' },
  { icon: Heart, text: 'Add a 2-minute warm-up before each session', priority: 'low' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-lg p-3 shadow-xl">
        <p className="text-sm font-medium text-white mb-1">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
            {entry.name !== 'Reps' ? '%' : ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { user } = useAuth();
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  const stats = [
    { label: 'Form Score', value: '86%', icon: Target, color: 'primary', change: '+3%' },
    { label: 'Safety Score', value: '91%', icon: Shield, color: 'emerald', change: '+5%' },
    { label: 'Total Workouts', value: '24', icon: Dumbbell, color: 'coral', change: '+4' },
    { label: 'Active Streak', value: '4 days', icon: Flame, color: 'primary', change: '' },
  ];

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />

      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto page-enter">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-display text-white">
              {greeting}, <span className="text-gradient">{user?.name?.split(' ')[0] || 'Athlete'}</span>
            </h1>
            <p className="text-dark-400 mt-1">Here's your fitness overview for today.</p>
          </div>
          <Link
            to="/ai-coach"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-primary text-white font-semibold text-sm
                     hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300 hover:-translate-y-0.5 shrink-0"
          >
            <Camera className="w-4 h-4" />
            Start AI Coach
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-5 card-hover group">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all group-hover:scale-110
                  ${stat.color === 'primary' ? 'bg-primary-500/15' : ''}
                  ${stat.color === 'emerald' ? 'bg-emerald-500/15' : ''}
                  ${stat.color === 'coral' ? 'bg-coral-500/15' : ''}`}>
                  <stat.icon className={`w-5 h-5
                    ${stat.color === 'primary' ? 'text-primary-400' : ''}
                    ${stat.color === 'emerald' ? 'text-emerald-400' : ''}
                    ${stat.color === 'coral' ? 'text-coral-400' : ''}`} />
                </div>
                {stat.change && (
                  <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    {stat.change}
                  </span>
                )}
              </div>
              <div className="text-2xl font-bold font-display text-white">{stat.value}</div>
              <div className="text-xs text-dark-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Weekly Progress Chart */}
          <div className="lg:col-span-2 glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-white font-display">Weekly Progress</h3>
                <p className="text-xs text-dark-400 mt-0.5">Form & Safety Score Trends</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary-400" />
                  <span className="text-xs text-dark-400">Form</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="text-xs text-dark-400">Safety</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="formGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={CHART_COLORS.primary} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="safetyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={CHART_COLORS.emerald} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={CHART_COLORS.emerald} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.gridLine} />
                <XAxis dataKey="day" stroke={CHART_COLORS.text} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={CHART_COLORS.text} fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="formScore" name="Form Score" stroke={CHART_COLORS.primary} 
                      fill="url(#formGrad)" strokeWidth={2} dot={false} />
                <Area type="monotone" dataKey="safetyScore" name="Safety Score" stroke={CHART_COLORS.emerald} 
                      fill="url(#safetyGrad)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Daily Reps */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-white font-display">Daily Reps</h3>
                <p className="text-xs text-dark-400 mt-0.5">This week</p>
              </div>
              <BarChart3 className="w-5 h-5 text-dark-400" />
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.gridLine} />
                <XAxis dataKey="day" stroke={CHART_COLORS.text} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={CHART_COLORS.text} fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="reps" name="Reps" fill={CHART_COLORS.coral} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Workouts */}
          <div className="lg:col-span-2 glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-white font-display">Recent Workouts</h3>
              <Link to="/history" className="text-xs text-primary-400 hover:text-primary-300 font-medium flex items-center gap-1 transition-colors">
                View All <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {recentWorkouts.map((workout) => {
                const exerciseInfo = Object.values(EXERCISES).find(e => e.name === workout.exercise);
                return (
                  <div key={workout.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/3 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-lg shrink-0">
                      {exerciseInfo?.icon || '🏋️'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-white">{workout.exercise}</span>
                        <span className="text-xs text-dark-500">{workout.date}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-0.5">
                        <span className="text-xs text-dark-400">{workout.reps} reps</span>
                        <span className="text-xs text-dark-400">{workout.duration}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className={`text-sm font-bold ${
                        workout.formScore >= 85 ? 'text-emerald-400' : 
                        workout.formScore >= 70 ? 'text-primary-400' : 'text-coral-400'
                      }`}>
                        {workout.formScore}%
                      </div>
                      <div className="text-[10px] text-dark-500">Form Score</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <Sparkles className="w-5 h-5 text-primary-400" />
              <h3 className="text-lg font-bold text-white font-display">AI Recommendations</h3>
            </div>
            <div className="space-y-4">
              {aiRecommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/3">
                  <div className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center ${
                    rec.priority === 'high' ? 'bg-coral-500/15' :
                    rec.priority === 'medium' ? 'bg-primary-500/15' : 'bg-emerald-500/15'
                  }`}>
                    <rec.icon className={`w-4 h-4 ${
                      rec.priority === 'high' ? 'text-coral-400' :
                      rec.priority === 'medium' ? 'text-primary-400' : 'text-emerald-400'
                    }`} />
                  </div>
                  <p className="text-sm text-dark-200 leading-relaxed">{rec.text}</p>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="mt-6 pt-5 border-t border-white/5">
              <h4 className="text-xs font-semibold text-dark-400 uppercase tracking-wider mb-3">Quick Start</h4>
              <div className="grid grid-cols-3 gap-2">
                {Object.values(EXERCISES).map((ex) => (
                  <Link
                    key={ex.id}
                    to={`/ai-coach?exercise=${ex.id}`}
                    className="flex flex-col items-center gap-1.5 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <span className="text-xl">{ex.icon}</span>
                    <span className="text-[10px] font-medium text-dark-400 group-hover:text-white transition-colors">
                      {ex.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
