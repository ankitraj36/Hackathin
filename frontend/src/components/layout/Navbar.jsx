import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Menu, X, Activity, LayoutDashboard, Camera, Dumbbell, 
  TrendingUp, History, User, LogOut, Shield, Users, BookOpen,
  ChevronDown
} from 'lucide-react';
import { APP_NAME } from '../../utils/constants';

const iconMap = {
  LayoutDashboard, Camera, Dumbbell, TrendingUp, History, User, Shield, Users, BookOpen,
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, isAuthenticated, isCoach, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const navLinks = isAuthenticated
    ? [
        { path: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
        { path: '/ai-coach', label: 'AI Coach', icon: 'Camera' },
        { path: '/workouts', label: 'Workouts', icon: 'Dumbbell' },
        { path: '/progress', label: 'Progress', icon: 'TrendingUp' },
        ...(isCoach ? [{ path: '/coach', label: 'Coach', icon: 'Users' }] : []),
      ]
    : [
        { path: '/#features', label: 'Features', icon: null },
        { path: '/#how-it-works', label: 'How It Works', icon: null },
        { path: '/research', label: 'Research', icon: 'BookOpen' },
        { path: '/privacy', label: 'Privacy', icon: 'Shield' },
      ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center 
                            group-hover:shadow-lg group-hover:shadow-primary-500/30 transition-all duration-300">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 
                            border-2 border-dark-950 animate-pulse" />
            </div>
            <span className="text-lg font-bold font-display text-white tracking-tight">
              {APP_NAME}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon ? iconMap[link.icon] : null;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium 
                            transition-all duration-200 ${
                    isActive(link.path)
                      ? 'bg-primary-500/15 text-primary-400'
                      : 'text-dark-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-white/5 
                           transition-all duration-200"
                >
                  <div className="w-8 h-8 rounded-lg gradient-emerald flex items-center justify-center text-sm font-bold text-white">
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <span className="text-sm font-medium text-dark-200 max-w-24 truncate">
                    {user?.name || 'User'}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-dark-400 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Profile Dropdown */}
                {profileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 w-56 glass rounded-xl shadow-xl shadow-black/30 
                                  animate-slide-down z-50 overflow-hidden">
                      <div className="p-3 border-b border-white/5">
                        <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                        <p className="text-xs text-dark-400 truncate">{user?.email}</p>
                      </div>
                      <div className="p-1.5">
                        <Link to="/profile" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-dark-200 hover:text-white hover:bg-white/5 transition-colors">
                          <User className="w-4 h-4" />
                          Profile
                        </Link>
                        <Link to="/history" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-dark-200 hover:text-white hover:bg-white/5 transition-colors">
                          <History className="w-4 h-4" />
                          Workout History
                        </Link>
                        <Link to="/privacy" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-dark-200 hover:text-white hover:bg-white/5 transition-colors">
                          <Shield className="w-4 h-4" />
                          Privacy
                        </Link>
                      </div>
                      <div className="p-1.5 border-t border-white/5">
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-coral-400 
                                   hover:bg-coral-500/10 transition-colors w-full text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-dark-200 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 text-sm font-semibold text-white rounded-xl gradient-primary 
                           hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300 
                           hover:-translate-y-0.5 active:translate-y-0"
                >
                  Start Free
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-dark-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden glass rounded-2xl mt-2 mb-4 p-4 animate-slide-down shadow-xl shadow-black/30">
            <div className="space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon ? iconMap[link.icon] : null;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive(link.path)
                        ? 'bg-primary-500/15 text-primary-400'
                        : 'text-dark-200 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {Icon && <Icon className="w-5 h-5" />}
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="border-t border-white/5 mt-3 pt-3">
              {isAuthenticated ? (
                <>
                  <Link to="/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-dark-200 hover:text-white hover:bg-white/5">
                    <User className="w-5 h-5" />
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-coral-400 hover:bg-coral-500/10 w-full text-left"
                  >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                  </button>
                </>
              ) : (
                <div className="flex gap-3 px-2">
                  <Link to="/login" className="flex-1 text-center px-4 py-2.5 text-sm font-medium text-dark-200 rounded-xl border border-white/10 hover:bg-white/5 transition-colors">
                    Sign In
                  </Link>
                  <Link to="/register" className="flex-1 text-center px-4 py-2.5 text-sm font-semibold text-white rounded-xl gradient-primary hover:shadow-lg transition-all">
                    Start Free
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
