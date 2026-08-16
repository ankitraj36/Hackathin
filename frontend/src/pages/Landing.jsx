import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity, Camera, Shield, TrendingUp, Zap, Brain, Eye, Heart,
  CheckCircle2, ArrowRight, ChevronDown, Play, Users, Target,
  Sparkles, Lock, BarChart3, AlertTriangle, Droplets, Timer,
  Dumbbell, Award, Monitor, Smartphone, Globe,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />

      {/* ============ HERO ============ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 gradient-mesh" />
        <div className="absolute inset-0 section-pattern" />
        
        {/* Animated orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary-500/10 blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-emerald-500/8 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-coral-500/5 blur-3xl animate-float" style={{ animationDelay: '4s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-primary-300">
                <Sparkles className="w-4 h-4" />
                AI-Powered Fitness Coaching
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1 variants={fadeInUp} className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black font-display leading-[0.9] tracking-tight mb-6">
              <span className="text-white">Train Smarter.</span>
              <br />
              <span className="text-gradient">Move Safer.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-dark-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              An AI-powered fitness and sports assistant that helps you improve 
              exercise form, track performance, and train more safely.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                to="/register"
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-semibold text-white rounded-2xl gradient-primary 
                         hover:shadow-xl hover:shadow-primary-500/30 transition-all duration-300 
                         hover:-translate-y-1 active:translate-y-0"
              >
                Start Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/ai-coach"
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-semibold text-white rounded-2xl 
                         glass hover:bg-white/10 transition-all duration-300 
                         hover:-translate-y-1 active:translate-y-0"
              >
                <Play className="w-5 h-5" />
                Try AI Coach
              </Link>
            </motion.div>

            {/* Stats Bar */}
            <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
              {[
                { value: '3', label: 'Exercises', icon: Dumbbell },
                { value: 'Real-time', label: 'AI Feedback', icon: Brain },
                { value: '100%', label: 'Privacy-First', icon: Lock },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <stat.icon className="w-4 h-4 text-primary-400" />
                    <span className="text-xl font-bold text-white font-display">{stat.value}</span>
                  </div>
                  <span className="text-xs text-dark-400">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <a href="#problem" className="flex flex-col items-center gap-2 text-dark-500 hover:text-dark-300 transition-colors">
              <span className="text-xs font-medium">Scroll to explore</span>
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ============ PROBLEM ============ */}
      <section id="problem" className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 section-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span variants={fadeIn} className="text-sm font-semibold text-coral-400 tracking-wider uppercase">
              The Problem
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mt-3 mb-6">
              Exercising Without <span className="text-gradient-coral">Proper Guidance</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-dark-300 max-w-2xl mx-auto text-lg">
              Most college students and beginners lack access to professional coaching,
              leading to injuries, poor form, and ineffective workouts.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { value: '73%', label: 'Students exercise without coaching', icon: Users, color: 'coral' },
              { value: '62%', label: 'Report poor exercise technique', icon: AlertTriangle, color: 'coral' },
              { value: '45%', label: 'Have experienced exercise-related pain', icon: Heart, color: 'coral' },
              { value: '89%', label: 'Want AI-powered guidance', icon: Brain, color: 'primary' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={scaleIn}
                className="glass rounded-2xl p-6 card-hover text-center"
              >
                <div className={`w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center
                  ${stat.color === 'coral' ? 'bg-coral-500/15' : 'bg-primary-500/15'}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color === 'coral' ? 'text-coral-400' : 'text-primary-400'}`} />
                </div>
                <div className="text-3xl font-black font-display text-white mb-2">{stat.value}</div>
                <p className="text-sm text-dark-400">{stat.label}</p>
                <p className="text-[10px] text-dark-600 mt-2 italic">Demo Data</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ SOLUTION ============ */}
      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 gradient-mesh opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span variants={fadeIn} className="text-sm font-semibold text-emerald-400 tracking-wider uppercase">
              Our Solution
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mt-3 mb-6">
              AI That <span className="text-gradient">Watches Your Form</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-dark-300 max-w-2xl mx-auto text-lg">
              Using computer vision and pose detection, FitGuard AI analyzes your exercise form 
              in real-time — right in your browser, with complete privacy.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
            className="grid lg:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Eye,
                title: 'Pose Detection',
                description: 'MediaPipe AI detects 33 body landmarks to understand your exact posture and joint angles.',
                color: 'primary',
              },
              {
                icon: Brain,
                title: 'Smart Analysis',
                description: 'Real-time calculation of joint angles, body alignment, and movement patterns for form scoring.',
                color: 'emerald',
              },
              {
                icon: Shield,
                title: 'Safety First',
                description: 'Continuous monitoring for risky movements, fatigue detection, and rest reminders.',
                color: 'coral',
              },
            ].map((feature) => (
              <motion.div
                key={feature.title}
                variants={scaleIn}
                className="glass rounded-2xl p-8 card-hover group"
              >
                <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center 
                  transition-all duration-300 group-hover:scale-110
                  ${feature.color === 'primary' ? 'bg-primary-500/15 group-hover:bg-primary-500/25' : ''}
                  ${feature.color === 'emerald' ? 'bg-emerald-500/15 group-hover:bg-emerald-500/25' : ''}
                  ${feature.color === 'coral' ? 'bg-coral-500/15 group-hover:bg-coral-500/25' : ''}`}>
                  <feature.icon className={`w-7 h-7
                    ${feature.color === 'primary' ? 'text-primary-400' : ''}
                    ${feature.color === 'emerald' ? 'text-emerald-400' : ''}
                    ${feature.color === 'coral' ? 'text-coral-400' : ''}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-display">{feature.title}</h3>
                <p className="text-dark-300 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how-it-works" className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 section-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span variants={fadeIn} className="text-sm font-semibold text-primary-400 tracking-wider uppercase">
              How It Works
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mt-3 mb-6">
              Four Simple Steps
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { step: '01', title: 'Open Camera', description: 'Grant camera permission. All processing stays in your browser.', icon: Camera, color: 'primary' },
              { step: '02', title: 'Select Exercise', description: 'Choose from squats, push-ups, or planks to get started.', icon: Dumbbell, color: 'emerald' },
              { step: '03', title: 'Start Moving', description: 'AI detects your pose and counts reps as you exercise.', icon: Activity, color: 'coral' },
              { step: '04', title: 'Get Feedback', description: 'Receive real-time form corrections and safety alerts.', icon: Sparkles, color: 'primary' },
            ].map((item) => (
              <motion.div
                key={item.step}
                variants={scaleIn}
                className="relative glass rounded-2xl p-6 card-hover group"
              >
                <span className={`text-6xl font-black font-display opacity-10 absolute top-4 right-4
                  ${item.color === 'primary' ? 'text-primary-400' : ''}
                  ${item.color === 'emerald' ? 'text-emerald-400' : ''}
                  ${item.color === 'coral' ? 'text-coral-400' : ''}`}>
                  {item.step}
                </span>
                <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center
                  ${item.color === 'primary' ? 'bg-primary-500/15' : ''}
                  ${item.color === 'emerald' ? 'bg-emerald-500/15' : ''}
                  ${item.color === 'coral' ? 'bg-coral-500/15' : ''}`}>
                  <item.icon className={`w-6 h-6
                    ${item.color === 'primary' ? 'text-primary-400' : ''}
                    ${item.color === 'emerald' ? 'text-emerald-400' : ''}
                    ${item.color === 'coral' ? 'text-coral-400' : ''}`} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 font-display">{item.title}</h3>
                <p className="text-sm text-dark-400 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ AI FEATURES ============ */}
      <section id="features" className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 gradient-mesh opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span variants={fadeIn} className="text-sm font-semibold text-emerald-400 tracking-wider uppercase">
              AI Features
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mt-3 mb-6">
              Intelligent <span className="text-gradient">Exercise Analysis</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              { icon: Eye, title: 'Pose Detection', desc: '33-point body landmark detection using MediaPipe AI', color: 'primary' },
              { icon: Target, title: 'Joint Angle Analysis', desc: 'Precise angle calculations for knees, elbows, hips, and shoulders', color: 'emerald' },
              { icon: Activity, title: 'Rep Counting', desc: 'Automatic repetition counting with state machine detection', color: 'coral' },
              { icon: BarChart3, title: 'Form Scoring', desc: 'Real-time form quality scoring based on biomechanical analysis', color: 'primary' },
              { icon: Shield, title: 'Safety Monitoring', desc: 'Continuous risk assessment and non-medical safety alerts', color: 'emerald' },
              { icon: Sparkles, title: 'Smart Feedback', desc: 'Contextual coaching cues like "Keep your back straighter"', color: 'coral' },
            ].map((feature) => (
              <motion.div
                key={feature.title}
                variants={scaleIn}
                className="glass rounded-2xl p-6 card-hover group flex items-start gap-4"
              >
                <div className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center
                  ${feature.color === 'primary' ? 'bg-primary-500/15' : ''}
                  ${feature.color === 'emerald' ? 'bg-emerald-500/15' : ''}
                  ${feature.color === 'coral' ? 'bg-coral-500/15' : ''}`}>
                  <feature.icon className={`w-5 h-5
                    ${feature.color === 'primary' ? 'text-primary-400' : ''}
                    ${feature.color === 'emerald' ? 'text-emerald-400' : ''}
                    ${feature.color === 'coral' ? 'text-coral-400' : ''}`} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1 font-display">{feature.title}</h3>
                  <p className="text-sm text-dark-400 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ SAFETY ============ */}
      <section id="safety" className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 section-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={staggerContainer}
            >
              <motion.span variants={fadeIn} className="text-sm font-semibold text-coral-400 tracking-wider uppercase">
                Safety System
              </motion.span>
              <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mt-3 mb-6">
                Your Safety <span className="text-gradient-coral">Comes First</span>
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-dark-300 text-lg mb-8 leading-relaxed">
                Our non-medical safety system monitors your workout for potential risks 
                and provides timely reminders to help you exercise more safely.
              </motion.p>
              <motion.div variants={staggerContainer} className="space-y-4">
                {[
                  { icon: AlertTriangle, text: 'Form degradation detection', desc: 'Alerts when technique quality drops' },
                  { icon: Timer, text: 'Rest & recovery reminders', desc: 'Periodic break suggestions based on activity' },
                  { icon: Droplets, text: 'Hydration reminders', desc: 'Stay hydrated during intense sessions' },
                  { icon: Heart, text: 'Warm-up & cool-down prompts', desc: 'Guided preparation and recovery phases' },
                ].map((item) => (
                  <motion.div
                    key={item.text}
                    variants={fadeInUp}
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-coral-500/10 flex items-center justify-center 
                                  group-hover:bg-coral-500/20 transition-colors">
                      <item.icon className="w-5 h-5 text-coral-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{item.text}</h4>
                      <p className="text-xs text-dark-400">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={scaleIn}
              className="glass rounded-3xl p-8 space-y-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-coral-500/15 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-coral-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Safety Monitor</h4>
                  <p className="text-xs text-dark-400">Live safety analysis</p>
                </div>
              </div>

              {/* Mock Safety Alerts */}
              {[
                { type: 'warning', message: 'Form quality is decreasing. Consider taking a rest.', time: '2m ago' },
                { type: 'info', message: 'Remember to stay hydrated. Time for a water break!', time: '5m ago' },
                { type: 'success', message: 'Great form on the last 5 reps! Keep it up.', time: '7m ago' },
              ].map((alert, i) => (
                <div
                  key={i}
                  className={`rounded-xl p-4 border ${
                    alert.type === 'warning' ? 'bg-coral-500/5 border-coral-500/20' :
                    alert.type === 'info' ? 'bg-primary-500/5 border-primary-500/20' :
                    'bg-emerald-500/5 border-emerald-500/20'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className={`text-sm ${
                      alert.type === 'warning' ? 'text-coral-300' :
                      alert.type === 'info' ? 'text-primary-300' :
                      'text-emerald-300'
                    }`}>
                      {alert.message}
                    </p>
                    <span className="text-[10px] text-dark-500 shrink-0">{alert.time}</span>
                  </div>
                </div>
              ))}

              <p className="text-[10px] text-dark-600 text-center italic">
                This is fitness guidance, not medical advice.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ ANALYTICS PREVIEW ============ */}
      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 gradient-mesh opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span variants={fadeIn} className="text-sm font-semibold text-primary-400 tracking-wider uppercase">
              Analytics
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mt-3 mb-6">
              Track Your <span className="text-gradient">Progress</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-dark-300 max-w-2xl mx-auto text-lg">
              Beautiful charts and insights to visualize your fitness journey, form improvements, and workout consistency.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              { title: 'Form Score Trend', value: '86%', change: '+12%', icon: TrendingUp, color: 'primary' },
              { title: 'Workout Consistency', value: '4/7', change: 'This Week', icon: BarChart3, color: 'emerald' },
              { title: 'Safety Score', value: '91%', change: 'Excellent', icon: Shield, color: 'coral' },
            ].map((card) => (
              <motion.div
                key={card.title}
                variants={scaleIn}
                className="glass rounded-2xl p-6 card-hover"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-dark-400">{card.title}</span>
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center
                    ${card.color === 'primary' ? 'bg-primary-500/15' : ''}
                    ${card.color === 'emerald' ? 'bg-emerald-500/15' : ''}
                    ${card.color === 'coral' ? 'bg-coral-500/15' : ''}`}>
                    <card.icon className={`w-4 h-4
                      ${card.color === 'primary' ? 'text-primary-400' : ''}
                      ${card.color === 'emerald' ? 'text-emerald-400' : ''}
                      ${card.color === 'coral' ? 'text-coral-400' : ''}`} />
                  </div>
                </div>
                <div className="text-3xl font-black font-display text-white mb-1">{card.value}</div>
                <span className={`text-sm font-medium
                  ${card.color === 'primary' ? 'text-primary-400' : ''}
                  ${card.color === 'emerald' ? 'text-emerald-400' : ''}
                  ${card.color === 'coral' ? 'text-coral-400' : ''}`}>
                  {card.change}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ IMPACT ============ */}
      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 section-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.span variants={fadeIn} className="text-sm font-semibold text-emerald-400 tracking-wider uppercase">
              Impact
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mt-3 mb-6">
              Making Fitness <span className="text-gradient">Accessible</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-dark-300 max-w-2xl mx-auto text-lg mb-12">
              Our goal is to democratize access to quality fitness guidance using AI technology.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Monitor, value: 'Browser-Based', label: 'No app download required' },
              { icon: Lock, value: 'Privacy-First', label: 'All AI runs locally' },
              { icon: Globe, value: 'Open Access', label: 'Free for students' },
              { icon: Smartphone, value: 'Responsive', label: 'Works on any device' },
            ].map((item) => (
              <motion.div
                key={item.value}
                variants={scaleIn}
                className="glass rounded-2xl p-6 card-hover"
              >
                <item.icon className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
                <div className="text-lg font-bold text-white mb-1 font-display">{item.value}</div>
                <p className="text-sm text-dark-400">{item.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ RESPONSIBLE AI ============ */}
      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 gradient-mesh opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="glass rounded-3xl p-8 lg:p-12"
          >
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <motion.span variants={fadeIn} className="text-sm font-semibold text-primary-400 tracking-wider uppercase">
                  Responsible AI
                </motion.span>
                <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold font-display text-white mt-3 mb-4">
                  Built with Ethics in Mind
                </motion.h2>
                <motion.p variants={fadeInUp} className="text-dark-300 leading-relaxed mb-6">
                  We take privacy, transparency, and responsible AI seriously. Your camera feed 
                  is processed entirely in your browser — no footage is uploaded to any server.
                </motion.p>
                <motion.div variants={fadeInUp}>
                  <Link
                    to="/privacy"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 
                             hover:text-primary-300 transition-colors group"
                  >
                    Learn about our AI practices
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </div>

              <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-4">
                {[
                  { icon: Lock, label: 'Local Processing' },
                  { icon: Eye, label: 'Transparent AI' },
                  { icon: Shield, label: 'Data Protection' },
                  { icon: Users, label: 'Human Oversight' },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    variants={scaleIn}
                    className="glass-light rounded-xl p-4 text-center card-hover"
                  >
                    <item.icon className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                    <p className="text-xs font-medium text-dark-200">{item.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 section-pattern" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold font-display text-white">
              Frequently Asked Questions
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-4"
          >
            {[
              {
                q: 'Is this a medical diagnosis tool?',
                a: 'No. FitGuard AI provides fitness guidance based on computer vision analysis. It is NOT a medical diagnosis system. Always consult a healthcare professional for medical advice.',
              },
              {
                q: 'Is my camera footage stored or uploaded?',
                a: 'No. All camera processing happens locally in your browser using MediaPipe. No video frames are sent to any server. Your privacy is our priority.',
              },
              {
                q: 'What exercises are supported?',
                a: 'Currently, FitGuard AI supports squats, push-ups, and planks. We plan to add more exercises and sports-specific analysis in future updates.',
              },
              {
                q: 'Do I need special equipment?',
                a: 'Just a device with a camera (laptop, tablet, or smartphone) and a modern web browser. No special equipment or app downloads required.',
              },
              {
                q: 'Is this free?',
                a: 'Yes! FitGuard AI is built as a college innovation project and is free to use for students and beginners.',
              },
            ].map((faq, i) => (
              <motion.details
                key={i}
                variants={fadeInUp}
                className="glass rounded-xl group"
              >
                <summary className="px-6 py-4 cursor-pointer text-white font-medium flex items-center justify-between list-none">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 text-dark-400 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="px-6 pb-4 text-sm text-dark-300 leading-relaxed">
                  {faq.a}
                </div>
              </motion.details>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 gradient-mesh" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mb-6">
              Ready to <span className="text-gradient">Train Smarter</span>?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-dark-300 mb-10 max-w-2xl mx-auto">
              Join FitGuard AI and start improving your exercise form with real-time AI feedback.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-semibold text-white rounded-2xl gradient-primary 
                         hover:shadow-xl hover:shadow-primary-500/30 transition-all duration-300 
                         hover:-translate-y-1"
              >
                Get Started — It's Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/research"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-semibold text-white rounded-2xl 
                         glass hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
              >
                View Research
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
