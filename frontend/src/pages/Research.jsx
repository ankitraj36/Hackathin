import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { motion } from 'framer-motion';
import {
  BookOpen, Users, AlertTriangle, Brain, Target, BarChart3,
  TrendingUp, CheckCircle2, Lightbulb, FileText, Sparkles,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, RadialBarChart, RadialBar,
} from 'recharts';
import { CHART_COLORS } from '../utils/constants';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

// Demo survey data — clearly labeled
const surveyData = {
  participants: 150,
  withoutCoaching: 73,
  exerciseDifficulty: 62,
  interestedInAI: 89,
  experiencedPain: 45,
};

const barrierData = [
  { name: 'No Coach', value: 42 },
  { name: 'Cost', value: 28 },
  { name: 'Time', value: 18 },
  { name: 'Knowledge', value: 35 },
  { name: 'Motivation', value: 22 },
];

const impactMetrics = [
  { name: 'Form Improvement', value: 78, fill: CHART_COLORS.primary },
  { name: 'Consistency', value: 65, fill: CHART_COLORS.emerald },
  { name: 'Engagement', value: 82, fill: CHART_COLORS.coral },
  { name: 'Completion', value: 71, fill: CHART_COLORS.purple },
];

const PIE_COLORS = [CHART_COLORS.primary, CHART_COLORS.emerald, CHART_COLORS.coral, CHART_COLORS.amber, CHART_COLORS.purple];

export default function Research() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto page-enter">
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={stagger} className="text-center mb-16">
          <motion.span variants={fadeInUp} className="text-sm font-semibold text-primary-400 tracking-wider uppercase">
            Research & Impact
          </motion.span>
          <motion.h1 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mt-3 mb-4">
            Evidence-Based <span className="text-gradient">Innovation</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-dark-300 max-w-2xl mx-auto text-lg">
            Our research identifies real fitness challenges faced by students and measures the impact of AI-powered coaching solutions.
          </motion.p>
        </motion.div>

        {/* Problem Evidence */}
        <section id="survey" className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="w-5 h-5 text-primary-400" />
            <h2 className="text-xl font-bold text-white font-display">Problem Evidence — Survey Dashboard</h2>
          </div>

          {/* Demo Data Banner */}
          <div className="mb-6 p-4 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center gap-3">
            <Lightbulb className="w-5 h-5 text-primary-400 shrink-0" />
            <p className="text-sm text-primary-200">
              <strong>Demo Data:</strong> The statistics below are sample/demonstration data. 
              Replace with actual survey results for your presentation.
            </p>
          </div>

          {/* Survey Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            {[
              { label: 'Participants', value: surveyData.participants, icon: Users, color: 'primary' },
              { label: 'Without Coaching', value: `${surveyData.withoutCoaching}%`, icon: AlertTriangle, color: 'coral' },
              { label: 'Exercise Difficulty', value: `${surveyData.exerciseDifficulty}%`, icon: Target, color: 'coral' },
              { label: 'Experienced Pain', value: `${surveyData.experiencedPain}%`, icon: AlertTriangle, color: 'coral' },
              { label: 'Want AI Coaching', value: `${surveyData.interestedInAI}%`, icon: Brain, color: 'emerald' },
            ].map(stat => (
              <div key={stat.label} className="glass rounded-2xl p-5 card-hover text-center">
                <div className={`w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center
                  ${stat.color === 'primary' ? 'bg-primary-500/15' : stat.color === 'emerald' ? 'bg-emerald-500/15' : 'bg-coral-500/15'}`}>
                  <stat.icon className={`w-5 h-5 ${stat.color === 'primary' ? 'text-primary-400' : stat.color === 'emerald' ? 'text-emerald-400' : 'text-coral-400'}`} />
                </div>
                <div className="text-2xl font-bold font-display text-white">{stat.value}</div>
                <div className="text-xs text-dark-400 mt-1">{stat.label}</div>
                <div className="text-[10px] text-dark-600 mt-1 italic">Demo Data</div>
              </div>
            ))}
          </div>

          {/* Barriers Chart */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-1 font-display">Common Fitness Barriers</h3>
              <p className="text-xs text-dark-400 mb-4">Percentage of respondents citing each barrier (Demo Data)</p>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={barrierData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.gridLine} />
                  <XAxis type="number" stroke={CHART_COLORS.text} fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis type="category" dataKey="name" stroke={CHART_COLORS.text} fontSize={12} tickLine={false} axisLine={false} width={80} />
                  <Tooltip contentStyle={{ background: '#1a1b2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
                           labelStyle={{ color: '#fff' }} itemStyle={{ color: CHART_COLORS.coral }} />
                  <Bar dataKey="value" fill={CHART_COLORS.coral} radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-1 font-display">Interest Distribution</h3>
              <p className="text-xs text-dark-400 mb-4">Survey response breakdown (Demo Data)</p>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={[
                    { name: 'Want AI Coaching', value: 89 },
                    { name: 'Unsure', value: 7 },
                    { name: 'Not Interested', value: 4 },
                  ]} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" stroke="none" paddingAngle={3}>
                    <Cell fill={CHART_COLORS.emerald} />
                    <Cell fill={CHART_COLORS.amber} />
                    <Cell fill={CHART_COLORS.text} />
                  </Pie>
                  <Tooltip contentStyle={{ background: '#1a1b2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
                           labelStyle={{ color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 mt-2">
                {[{ n: 'Want AI', c: CHART_COLORS.emerald }, { n: 'Unsure', c: CHART_COLORS.amber }, { n: 'No', c: CHART_COLORS.text }].map(i => (
                  <div key={i.n} className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: i.c }} />
                    <span className="text-xs text-dark-300">{i.n}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Impact Metrics */}
        <section id="impact" className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xl font-bold text-white font-display">Impact Metrics</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {impactMetrics.map(metric => (
              <div key={metric.name} className="glass rounded-2xl p-5 card-hover text-center">
                <div className="relative w-20 h-20 mx-auto mb-3">
                  <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                    <circle cx="18" cy="18" r="14" fill="none" stroke={metric.fill} strokeWidth="3"
                      strokeDasharray={`${metric.value * 0.88} 100`} strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold text-white">{metric.value}%</span>
                  </div>
                </div>
                <div className="text-sm font-medium text-dark-200">{metric.name}</div>
                <div className="text-[10px] text-dark-600 mt-1 italic">Demo Metric</div>
              </div>
            ))}
          </div>
        </section>

        {/* Methodology */}
        <section id="methodology" className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <FileText className="w-5 h-5 text-primary-400" />
            <h2 className="text-xl font-bold text-white font-display">Methodology</h2>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-white mb-3">Data Collection</h4>
                <ul className="space-y-2">
                  {['Online surveys distributed to college students', 'Anonymous questionnaire format', 'Quantitative and qualitative data collected', 'Focus groups for in-depth understanding'].map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-dark-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-3">AI Evaluation</h4>
                <ul className="space-y-2">
                  {['MediaPipe Pose Landmarker for detection', 'Joint angle calculation for form scoring', 'State machine for repetition counting', 'Configurable thresholds for accuracy tuning'].map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-dark-300">
                      <Sparkles className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
