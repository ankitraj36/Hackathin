import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import {
  Users, Search, TrendingUp, Target, Shield, Clock, Calendar,
  ChevronRight, MessageSquare, Send, Award,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CHART_COLORS } from '../utils/constants';

const demoAthletes = [
  { id: 1, name: 'Rahul Kumar', email: 'rahul@example.com', fitnessLevel: 'Intermediate', totalWorkouts: 24, formScore: 86, safetyScore: 91, lastActive: '2 hours ago', sport: 'General Fitness' },
  { id: 2, name: 'Priya Sharma', email: 'priya@example.com', fitnessLevel: 'Beginner', totalWorkouts: 12, formScore: 72, safetyScore: 85, lastActive: '1 day ago', sport: 'Yoga' },
  { id: 3, name: 'Amit Patel', email: 'amit@example.com', fitnessLevel: 'Advanced', totalWorkouts: 48, formScore: 92, safetyScore: 95, lastActive: '5 hours ago', sport: 'Weightlifting' },
  { id: 4, name: 'Sneha Reddy', email: 'sneha@example.com', fitnessLevel: 'Beginner', totalWorkouts: 8, formScore: 68, safetyScore: 78, lastActive: '3 days ago', sport: 'Running' },
  { id: 5, name: 'Vikram Singh', email: 'vikram@example.com', fitnessLevel: 'Intermediate', totalWorkouts: 32, formScore: 84, safetyScore: 89, lastActive: '12 hours ago', sport: 'Cricket' },
];

const athleteProgressData = [
  { week: 'W1', formScore: 65 }, { week: 'W2', formScore: 70 }, { week: 'W3', formScore: 72 },
  { week: 'W4', formScore: 78 }, { week: 'W5', formScore: 82 }, { week: 'W6', formScore: 86 },
];

export default function CoachDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAthlete, setSelectedAthlete] = useState(null);
  const [recommendation, setRecommendation] = useState('');

  const filtered = demoAthletes.filter(a =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto page-enter">
        <div className="mb-8">
          <h1 className="text-2xl font-bold font-display text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-primary-400" />
            Coach Dashboard
          </h1>
          <p className="text-dark-400 text-sm mt-1">Monitor and guide your athletes</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Athletes', value: demoAthletes.length, icon: Users, color: 'primary' },
            { label: 'Avg Form Score', value: `${Math.round(demoAthletes.reduce((a, b) => a + b.formScore, 0) / demoAthletes.length)}%`, icon: Target, color: 'emerald' },
            { label: 'Avg Safety', value: `${Math.round(demoAthletes.reduce((a, b) => a + b.safetyScore, 0) / demoAthletes.length)}%`, icon: Shield, color: 'coral' },
            { label: 'Active Today', value: demoAthletes.filter(a => a.lastActive.includes('hour')).length, icon: TrendingUp, color: 'primary' },
          ].map(stat => (
            <div key={stat.label} className="glass rounded-2xl p-5 card-hover">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3
                ${stat.color === 'primary' ? 'bg-primary-500/15' : stat.color === 'emerald' ? 'bg-emerald-500/15' : 'bg-coral-500/15'}`}>
                <stat.icon className={`w-5 h-5 ${stat.color === 'primary' ? 'text-primary-400' : stat.color === 'emerald' ? 'text-emerald-400' : 'text-coral-400'}`} />
              </div>
              <div className="text-2xl font-bold font-display text-white">{stat.value}</div>
              <div className="text-xs text-dark-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Athletes List */}
          <div className="lg:col-span-2 glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search athletes..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl glass text-white placeholder-dark-500 text-sm focus:ring-2 focus:ring-primary-500/40" />
              </div>
            </div>

            <div className="space-y-3">
              {filtered.map(athlete => (
                <button key={athlete.id} onClick={() => setSelectedAthlete(athlete)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all ${
                    selectedAthlete?.id === athlete.id ? 'bg-primary-500/10 border border-primary-500/20' : 'hover:bg-white/3'
                  }`}>
                  <div className="w-11 h-11 rounded-xl gradient-primary flex items-center justify-center text-sm font-bold text-white shrink-0">
                    {athlete.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white">{athlete.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-dark-300">{athlete.fitnessLevel}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-xs text-dark-400">{athlete.sport}</span>
                      <span className="text-xs text-dark-500">{athlete.lastActive}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className={`text-sm font-bold ${athlete.formScore >= 80 ? 'text-emerald-400' : athlete.formScore >= 65 ? 'text-primary-400' : 'text-coral-400'}`}>
                      {athlete.formScore}%
                    </div>
                    <div className="text-[10px] text-dark-500">Form</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-dark-500 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Athlete Detail / Recommendation */}
          <div className="space-y-4">
            {selectedAthlete ? (
              <>
                <div className="glass rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl gradient-emerald flex items-center justify-center text-lg font-bold text-white">
                      {selectedAthlete.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{selectedAthlete.name}</h3>
                      <p className="text-xs text-dark-400">{selectedAthlete.email}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/3 rounded-xl p-3 text-center">
                      <div className="text-lg font-bold text-white">{selectedAthlete.totalWorkouts}</div>
                      <div className="text-[10px] text-dark-400">Workouts</div>
                    </div>
                    <div className="bg-white/3 rounded-xl p-3 text-center">
                      <div className="text-lg font-bold text-emerald-400">{selectedAthlete.formScore}%</div>
                      <div className="text-[10px] text-dark-400">Form Score</div>
                    </div>
                    <div className="bg-white/3 rounded-xl p-3 text-center">
                      <div className="text-lg font-bold text-primary-400">{selectedAthlete.safetyScore}%</div>
                      <div className="text-[10px] text-dark-400">Safety Score</div>
                    </div>
                    <div className="bg-white/3 rounded-xl p-3 text-center">
                      <div className="text-lg font-bold text-white">{selectedAthlete.fitnessLevel}</div>
                      <div className="text-[10px] text-dark-400">Level</div>
                    </div>
                  </div>
                </div>

                {/* Progress Chart */}
                <div className="glass rounded-2xl p-5">
                  <h4 className="text-sm font-semibold text-white mb-3">Form Score Progress</h4>
                  <ResponsiveContainer width="100%" height={150}>
                    <BarChart data={athleteProgressData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.gridLine} />
                      <XAxis dataKey="week" stroke={CHART_COLORS.text} fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis stroke={CHART_COLORS.text} fontSize={10} tickLine={false} axisLine={false} domain={[50, 100]} />
                      <Bar dataKey="formScore" fill={CHART_COLORS.emerald} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Recommendation Input */}
                <div className="glass rounded-2xl p-5">
                  <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-primary-400" />
                    Send Recommendation
                  </h4>
                  <textarea value={recommendation} onChange={(e) => setRecommendation(e.target.value)}
                    placeholder="Type your coaching recommendation..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl glass text-white placeholder-dark-500 text-sm resize-none focus:ring-2 focus:ring-primary-500/40 mb-3" />
                  <button onClick={() => { alert('Recommendation sent!'); setRecommendation(''); }}
                    className="w-full py-2.5 rounded-xl gradient-primary text-white text-sm font-medium flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary-500/30 transition-all">
                    <Send className="w-4 h-4" />
                    Send
                  </button>
                </div>
              </>
            ) : (
              <div className="glass rounded-2xl p-8 text-center">
                <Users className="w-10 h-10 text-dark-500 mx-auto mb-3" />
                <p className="text-sm text-dark-400">Select an athlete to view details</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
