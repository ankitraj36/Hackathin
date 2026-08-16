import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { motion } from 'framer-motion';
import {
  Shield, Lock, Eye, Camera, Database, Trash2, Brain, Users,
  Accessibility, AlertTriangle, CheckCircle2, FileText, Heart,
  Monitor, Server, UserCheck, Scale, Globe,
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

export default function Privacy() {
  const sections = [
    {
      id: 'camera',
      icon: Camera,
      title: 'Camera Permission & Processing',
      color: 'primary',
      content: [
        { icon: CheckCircle2, text: 'Camera access requires explicit user permission via browser dialog' },
        { icon: CheckCircle2, text: 'All pose detection runs locally in your browser using MediaPipe' },
        { icon: CheckCircle2, text: 'No video frames are sent to any server or stored anywhere' },
        { icon: CheckCircle2, text: 'Camera feed is immediately discarded after pose analysis' },
        { icon: CheckCircle2, text: 'You can revoke camera permission at any time via browser settings' },
      ],
    },
    {
      id: 'data',
      icon: Database,
      title: 'Data Collection & Storage',
      color: 'emerald',
      content: [
        { icon: CheckCircle2, text: 'We store: account info (name, email), workout statistics, and form scores' },
        { icon: CheckCircle2, text: 'We DO NOT store: video footage, camera frames, or pose landmark data' },
        { icon: CheckCircle2, text: 'Workout data is aggregated statistics only (reps, scores, duration)' },
        { icon: CheckCircle2, text: 'Passwords are hashed using bcrypt — never stored in plain text' },
        { icon: CheckCircle2, text: 'JWT tokens are stored locally and expire after 7 days' },
      ],
    },
    {
      id: 'protection',
      icon: Lock,
      title: 'Data Protection',
      color: 'coral',
      content: [
        { icon: CheckCircle2, text: 'All API communication uses HTTPS encryption' },
        { icon: CheckCircle2, text: 'MongoDB database secured with authentication and access controls' },
        { icon: CheckCircle2, text: 'Environment variables used for all sensitive configuration' },
        { icon: CheckCircle2, text: 'Input validation on all API endpoints to prevent injection attacks' },
        { icon: CheckCircle2, text: 'CORS configured to allow only authorized frontend domains' },
      ],
    },
    {
      id: 'consent',
      icon: UserCheck,
      title: 'User Consent',
      color: 'primary',
      content: [
        { icon: CheckCircle2, text: 'Camera permission is requested only when you navigate to the AI Coach' },
        { icon: CheckCircle2, text: 'Registration requires explicit acceptance of terms' },
        { icon: CheckCircle2, text: 'You can decline camera access and still use non-camera features' },
        { icon: CheckCircle2, text: 'No third-party analytics or tracking without disclosure' },
      ],
    },
    {
      id: 'deletion',
      icon: Trash2,
      title: 'Data Deletion',
      color: 'coral',
      content: [
        { icon: CheckCircle2, text: 'You can request deletion of your account and all associated data' },
        { icon: CheckCircle2, text: 'Workout history can be cleared from your profile settings' },
        { icon: CheckCircle2, text: 'Account deletion removes all personal data from our database' },
        { icon: CheckCircle2, text: 'Since camera data is never stored, there is nothing to delete' },
      ],
    },
  ];

  const responsibleAI = [
    {
      icon: AlertTriangle,
      title: 'AI Limitations',
      points: [
        'Pose detection accuracy depends on camera angle, lighting, and clothing',
        'Form scoring is based on angle approximations, not clinical biomechanics',
        'The system cannot detect all types of incorrect form or injury risks',
        'Detection accuracy may vary across different body types and positions',
        'This system is NOT a replacement for professional fitness instruction',
      ],
    },
    {
      icon: Scale,
      title: 'Bias Considerations',
      points: [
        'MediaPipe models are trained on diverse datasets but may have biases',
        'Detection accuracy may vary across body types, skin tones, and clothing',
        'We use configurable thresholds to allow adjustment for different users',
        'We acknowledge these limitations and are committed to improvement',
        'User feedback is welcome to help identify and address bias issues',
      ],
    },
    {
      icon: Accessibility,
      title: 'Accessibility',
      points: [
        'Responsive design works on desktops, tablets, and mobile devices',
        'Semantic HTML used throughout for screen reader compatibility',
        'Keyboard navigation supported for all interactive elements',
        'High contrast text on dark backgrounds for readability',
        'Non-camera features available for users who cannot use camera',
      ],
    },
    {
      icon: Users,
      title: 'Human Supervision',
      points: [
        'AI feedback is supplementary — not a replacement for human coaches',
        'Users are encouraged to exercise under supervision when possible',
        'Coach dashboard allows human oversight of AI-generated assessments',
        'Professional medical advice should always take precedence over AI guidance',
        'The system clearly states it is NOT a medical diagnosis tool',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto page-enter">
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={stagger} className="text-center mb-16">
          <motion.span variants={fadeInUp} className="text-sm font-semibold text-emerald-400 tracking-wider uppercase">
            Privacy & Ethics
          </motion.span>
          <motion.h1 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mt-3 mb-4">
            Privacy & <span className="text-gradient">Responsible AI</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-dark-300 max-w-2xl mx-auto text-lg">
            We believe in transparency, privacy, and responsible use of AI technology. 
            Here's everything you need to know about how FitGuard AI handles your data.
          </motion.p>
        </motion.div>

        {/* Privacy Key Highlight */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-12 p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">
            <Shield className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-emerald-300 mb-2">Privacy-First Architecture</h3>
            <p className="text-emerald-200/80 leading-relaxed">
              <strong>Your camera footage never leaves your device.</strong> All pose detection and exercise analysis 
              is performed locally in your browser using MediaPipe. We only store workout statistics (rep counts, 
              scores, duration) — never video data.
            </p>
          </div>
        </motion.div>

        {/* Privacy Sections */}
        <div className="space-y-6 mb-16">
          {sections.map((section) => (
            <motion.div
              key={section.id}
              id={section.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={fadeInUp}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center
                  ${section.color === 'primary' ? 'bg-primary-500/15' : section.color === 'emerald' ? 'bg-emerald-500/15' : 'bg-coral-500/15'}`}>
                  <section.icon className={`w-5 h-5 ${section.color === 'primary' ? 'text-primary-400' : section.color === 'emerald' ? 'text-emerald-400' : 'text-coral-400'}`} />
                </div>
                <h3 className="text-lg font-bold text-white font-display">{section.title}</h3>
              </div>
              <ul className="space-y-2.5">
                {section.content.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-dark-200">
                    <item.icon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    {item.text}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Responsible AI Section */}
        <div id="responsible-ai" className="mb-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-8"
          >
            <h2 className="text-2xl font-bold font-display text-white">Responsible AI Practices</h2>
            <p className="text-dark-400 mt-2">Our commitment to ethical and transparent AI</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {responsibleAI.map((section) => (
              <motion.div
                key={section.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={fadeInUp}
                className="glass rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <section.icon className="w-5 h-5 text-primary-400" />
                  <h3 className="text-base font-bold text-white font-display">{section.title}</h3>
                </div>
                <ul className="space-y-2">
                  {section.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-dark-300">
                      <span className="text-dark-500 shrink-0">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Medical Disclaimer */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="p-6 rounded-2xl bg-coral-500/10 border border-coral-500/20"
        >
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-coral-400 shrink-0" />
            <div>
              <h3 className="text-lg font-bold text-coral-300 mb-2">Medical Disclaimer</h3>
              <p className="text-coral-200/80 text-sm leading-relaxed">
                FitGuard AI provides fitness guidance based on computer vision analysis. It is <strong>NOT</strong> a 
                medical diagnosis system and should not be used to diagnose, treat, or prevent any medical condition. 
                This system <strong>cannot</strong> detect injuries, diagnose medical conditions, or replace professional 
                medical advice. Always consult a qualified healthcare professional before starting any exercise program, 
                especially if you have pre-existing medical conditions.
              </p>
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
