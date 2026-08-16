import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Mail, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { APP_NAME } from '../utils/constants';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSubmitted(true);
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center p-6">
      <div className="absolute inset-0 gradient-mesh opacity-30 pointer-events-none" />
      <div className="absolute inset-0 section-pattern pointer-events-none" />

      <div className="relative w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-2.5 mb-12">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold font-display text-white">{APP_NAME}</span>
        </Link>

        {submitted ? (
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold font-display text-white mb-3">Check your email</h2>
            <p className="text-dark-300 mb-8">
              If an account exists for <span className="text-white font-medium">{email}</span>, 
              you'll receive a password reset link shortly.
            </p>
            <Link to="/login" className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium text-sm transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Sign In
            </Link>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold font-display text-white mb-2">Forgot password?</h2>
            <p className="text-dark-400 mb-8">Enter your email and we'll send you a reset link.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="reset-email" className="block text-sm font-medium text-dark-200 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                  <input id="reset-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl glass text-white placeholder-dark-500 text-sm focus:ring-2 focus:ring-primary-500/40 transition-all" />
                </div>
              </div>
              <button type="submit" disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl gradient-primary text-white font-semibold text-sm
                         hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300
                         disabled:opacity-60 flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Send Reset Link<ArrowRight className="w-4 h-4" /></>
                )}
              </button>
            </form>

            <p className="mt-6 text-center">
              <Link to="/login" className="inline-flex items-center gap-1.5 text-sm text-dark-400 hover:text-dark-200 transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Back to Sign In
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
