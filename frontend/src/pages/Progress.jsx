import Navbar from '../components/layout/Navbar';
import { TrendingUp, Target, Shield, Dumbbell, Flame, Clock, Award, Calendar } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, Legend,
} from 'recharts';
import { CHART_COLORS } from '../utils/constants';

// Demo analytics data
const weeklyFormScores = [
  { week: 'W1', score: 72 }, { week: 'W2', score: 75 }, { week: 'W3', score: 78 },
  { week: 'W4', score: 82 }, { week: 'W5', score: 80 }, { week: 'W6', score: 85 },
  { week: 'W7', score: 83 }, { week: 'W8', score: 86 },
];

const monthlyWorkouts = [
  { month: 'Mar', workouts: 8 }, { month: 'Apr', workouts: 12 }, { month: 'May', workouts: 15 },
  { month: 'Jun', workouts: 18 }, { month: 'Jul', workouts: 16 }, { month: 'Aug', workouts: 20 },
];

const exerciseDistribution = [
  { name: 'Squat', value: 45 }, { name: 'Push-up', value: 35 }, { name: 'Plank', value: 20 },
];

const repHistory = [
  { date: '08/01', squats: 20, pushups: 15, plank: 60 },
  { date: '08/04', squats: 25, pushups: 18, plank: 75 },
  { date: '08/07', squats: 30, pushups: 20, plank: 90 },
  { date: '08/10', squats: 28, pushups: 22, plank: 100 },
  { date: '08/13', squats: 35, pushups: 25, plank: 105 },
  { date: '08/16', squats: 32, pushups: 28, plank: 120 },
];

const PIE_COLORS = [CHART_COLORS.primary, CHART_COLORS.emerald, CHART_COLORS.coral];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-lg p-3 shadow-xl">
        <p className="text-sm font-medium text-white mb-1">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {entry.value}{entry.name?.includes('Score') ? '%' : ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Progress() {
  const personalBests = [
    { label: 'Max Squats', value: '35', icon: Dumbbell, color: 'primary' },
    { label: 'Best Form Score', value: '94%', icon: Target, color: 'emerald' },
    { label: 'Longest Plank', value: '2:05', icon: Clock, color: 'coral' },
    { label: 'Best Streak', value: '7 days', icon: Flame, color: 'primary' },
  ];

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto page-enter">
        <div className="mb-8">
          <h1 className="text-2xl font-bold font-display text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary-400" />
            Progress & Analytics
          </h1>
          <p className="text-dark-400 text-sm mt-1">Track your fitness journey over time</p>
        </div>

        {/* Personal Bests */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {personalBests.map((pb) => (
            <div key={pb.label} className="glass rounded-2xl p-5 card-hover">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3
                ${pb.color === 'primary' ? 'bg-primary-500/15' : ''}
                ${pb.color === 'emerald' ? 'bg-emerald-500/15' : ''}
                ${pb.color === 'coral' ? 'bg-coral-500/15' : ''}`}>
                <pb.icon className={`w-5 h-5
                  ${pb.color === 'primary' ? 'text-primary-400' : ''}
                  ${pb.color === 'emerald' ? 'text-emerald-400' : ''}
                  ${pb.color === 'coral' ? 'text-coral-400' : ''}`} />
              </div>
              <div className="text-2xl font-bold font-display text-white">{pb.value}</div>
              <div className="text-xs text-dark-400 mt-1 flex items-center gap-1">
                <Award className="w-3 h-3" />
                {pb.label}
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Form Score Trend */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-1 font-display">Form Score Trend</h3>
            <p className="text-xs text-dark-400 mb-4">Weekly average form score</p>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={weeklyFormScores}>
                <defs>
                  <linearGradient id="formGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={CHART_COLORS.primary} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.gridLine} />
                <XAxis dataKey="week" stroke={CHART_COLORS.text} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={CHART_COLORS.text} fontSize={12} tickLine={false} axisLine={false} domain={[60, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="score" name="Form Score" stroke={CHART_COLORS.primary}
                      fill="url(#formGrad2)" strokeWidth={2.5} dot={{ fill: CHART_COLORS.primary, r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Workouts */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-1 font-display">Monthly Workouts</h3>
            <p className="text-xs text-dark-400 mb-4">Total workout sessions per month</p>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyWorkouts}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.gridLine} />
                <XAxis dataKey="month" stroke={CHART_COLORS.text} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={CHART_COLORS.text} fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="workouts" name="Workouts" fill={CHART_COLORS.emerald} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Exercise Distribution */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-1 font-display">Exercise Distribution</h3>
            <p className="text-xs text-dark-400 mb-4">Breakdown by exercise type</p>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={exerciseDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                     dataKey="value" stroke="none" paddingAngle={4}>
                  {exerciseDistribution.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2">
              {exerciseDistribution.map((item, i) => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                  <span className="text-xs text-dark-300">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Rep History */}
          <div className="lg:col-span-2 glass rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-1 font-display">Repetition History</h3>
            <p className="text-xs text-dark-400 mb-4">Reps per exercise over time</p>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={repHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.gridLine} />
                <XAxis dataKey="date" stroke={CHART_COLORS.text} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={CHART_COLORS.text} fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '12px', color: CHART_COLORS.text }} />
                <Line type="monotone" dataKey="squats" name="Squats" stroke={CHART_COLORS.primary} strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="pushups" name="Push-ups" stroke={CHART_COLORS.emerald} strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="plank" name="Plank (sec)" stroke={CHART_COLORS.coral} strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}
