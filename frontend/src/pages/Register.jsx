import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Activity, Mail, Lock, Eye, EyeOff, ArrowRight, User, Calendar, Ruler, Weight } from 'lucide-react';
import { APP_NAME, FITNESS_LEVELS, SPORTS } from '../utils/constants';

export default function Register() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    age: '', fitnessLevel: 'beginner', preferredSport: 'General Fitness',
    height: '', weight: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, error, clearError } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    clearError();
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step === 1) {
      if (formData.password !== formData.confirmPassword) {
        return;
      }
      setStep(2);
      return;
    }
    setIsSubmitting(true);
    try {
      const { confirmPassword, ...data } = formData;
      await register(data);
      navigate('/dashboard');
    } catch {
      // Error handled by AuthContext
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 gradient-mesh" />
        <div className="absolute inset-0 section-pattern" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl animate-float" />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 rounded-full bg-primary-500/8 blur-3xl animate-float" style={{ animationDelay: '3s' }} />

        <div className="relative z-10 max-w-md text-center px-8">
          <div className="w-16 h-16 rounded-2xl gradient-emerald flex items-center justify-center mx-auto mb-8 glow-emerald">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-black font-display text-white mb-4">
            Join <span className="text-gradient">{APP_NAME}</span>
          </h1>
          <p className="text-dark-300 text-lg leading-relaxed">
            Start your journey to smarter, safer fitness training with AI-powered coaching.
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-display text-white">{APP_NAME}</span>
            </Link>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center gap-3 mb-8">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold
                  ${step >= s ? 'gradient-primary text-white' : 'bg-dark-800 text-dark-500'}`}>
                  {s}
                </div>
                <span className={`text-sm font-medium ${step >= s ? 'text-white' : 'text-dark-500'}`}>
                  {s === 1 ? 'Account' : 'Profile'}
                </span>
                {s < 2 && <div className={`flex-1 h-0.5 rounded ${step > s ? 'bg-primary-500' : 'bg-dark-800'}`} />}
              </div>
            ))}
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold font-display text-white mb-1">
              {step === 1 ? 'Create your account' : 'Complete your profile'}
            </h2>
            <p className="text-dark-400 text-sm">
              {step === 1 ? 'Enter your details to get started.' : 'Help us personalize your experience.'}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-coral-500/10 border border-coral-500/20 text-sm text-coral-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 1 ? (
              <>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-dark-200 mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                    <input id="name" name="name" type="text" required value={formData.name} onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl glass text-white placeholder-dark-500 text-sm focus:ring-2 focus:ring-primary-500/40 transition-all" />
                  </div>
                </div>
                <div>
                  <label htmlFor="reg-email" className="block text-sm font-medium text-dark-200 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                    <input id="reg-email" name="email" type="email" required value={formData.email} onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl glass text-white placeholder-dark-500 text-sm focus:ring-2 focus:ring-primary-500/40 transition-all" />
                  </div>
                </div>
                <div>
                  <label htmlFor="reg-password" className="block text-sm font-medium text-dark-200 mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                    <input id="reg-password" name="password" type={showPassword ? 'text' : 'password'} required minLength={6}
                      value={formData.password} onChange={handleChange} placeholder="Min 6 characters"
                      className="w-full pl-11 pr-12 py-3.5 rounded-xl glass text-white placeholder-dark-500 text-sm focus:ring-2 focus:ring-primary-500/40 transition-all" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-500 hover:text-dark-300 transition-colors">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-dark-200 mb-2">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                    <input id="confirmPassword" name="confirmPassword" type="password" required minLength={6}
                      value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm your password"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl glass text-white placeholder-dark-500 text-sm focus:ring-2 focus:ring-primary-500/40 transition-all" />
                  </div>
                  {formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword && (
                    <p className="text-xs text-coral-400 mt-1">Passwords do not match</p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="age" className="block text-sm font-medium text-dark-200 mb-2">Age</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                      <input id="age" name="age" type="number" min="10" max="100" value={formData.age} onChange={handleChange}
                        placeholder="25"
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl glass text-white placeholder-dark-500 text-sm focus:ring-2 focus:ring-primary-500/40 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="fitnessLevel" className="block text-sm font-medium text-dark-200 mb-2">Fitness Level</label>
                    <select id="fitnessLevel" name="fitnessLevel" value={formData.fitnessLevel} onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl glass text-white text-sm focus:ring-2 focus:ring-primary-500/40 transition-all appearance-none cursor-pointer">
                      {FITNESS_LEVELS.map((l) => (
                        <option key={l.value} value={l.value} className="bg-dark-900">{l.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="preferredSport" className="block text-sm font-medium text-dark-200 mb-2">Preferred Sport</label>
                  <select id="preferredSport" name="preferredSport" value={formData.preferredSport} onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl glass text-white text-sm focus:ring-2 focus:ring-primary-500/40 transition-all appearance-none cursor-pointer">
                    {SPORTS.map((s) => (
                      <option key={s} value={s} className="bg-dark-900">{s}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="height" className="block text-sm font-medium text-dark-200 mb-2">Height (cm)</label>
                    <div className="relative">
                      <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                      <input id="height" name="height" type="number" min="100" max="250" value={formData.height} onChange={handleChange}
                        placeholder="170"
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl glass text-white placeholder-dark-500 text-sm focus:ring-2 focus:ring-primary-500/40 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="weight" className="block text-sm font-medium text-dark-200 mb-2">Weight (kg)</label>
                    <div className="relative">
                      <Weight className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                      <input id="weight" name="weight" type="number" min="20" max="300" value={formData.weight} onChange={handleChange}
                        placeholder="70"
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl glass text-white placeholder-dark-500 text-sm focus:ring-2 focus:ring-primary-500/40 transition-all" />
                    </div>
                  </div>
                </div>
              </>
            )}

            <div className="flex gap-3 pt-2">
              {step === 2 && (
                <button type="button" onClick={() => setStep(1)}
                  className="flex-1 py-3.5 rounded-xl glass text-dark-200 font-medium text-sm hover:bg-white/5 transition-all">
                  Back
                </button>
              )}
              <button type="submit" disabled={isSubmitting || (step === 1 && formData.password !== formData.confirmPassword)}
                className="flex-1 py-3.5 rounded-xl gradient-primary text-white font-semibold text-sm
                         hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300
                         hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed
                         flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    {step === 1 ? 'Continue' : 'Create Account'}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-dark-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
