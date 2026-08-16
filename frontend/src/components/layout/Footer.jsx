import { Link } from 'react-router-dom';
import { Activity, Github, Twitter, Mail, Heart, ArrowUpRight } from 'lucide-react';
import { APP_NAME } from '../../utils/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { label: 'AI Coach', path: '/ai-coach' },
      { label: 'Workouts', path: '/workouts' },
      { label: 'Analytics', path: '/progress' },
      { label: 'Safety', path: '/#safety' },
    ],
    Research: [
      { label: 'Problem Statement', path: '/research' },
      { label: 'Impact Metrics', path: '/research#impact' },
      { label: 'Survey Data', path: '/research#survey' },
      { label: 'Methodology', path: '/research#methodology' },
    ],
    Legal: [
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Responsible AI', path: '/privacy#responsible-ai' },
      { label: 'Terms of Use', path: '/privacy#terms' },
      { label: 'Data Policy', path: '/privacy#data' },
    ],
  };

  return (
    <footer className="relative border-t border-white/5 bg-dark-950">
      {/* Mesh background */}
      <div className="absolute inset-0 gradient-mesh opacity-30 pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 lg:py-16 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold font-display text-white">{APP_NAME}</span>
            </Link>
            <p className="text-sm text-dark-400 leading-relaxed mb-6">
              AI-powered fitness and sports safety coaching for everyone. Train smarter, move safer.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Github, href: '#', label: 'GitHub' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Mail, href: 'mailto:team@fitguard.ai', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center 
                           text-dark-400 hover:text-white hover:bg-white/10 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-dark-400 hover:text-primary-400 transition-colors 
                               flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 translate-x-0.5 
                                              group-hover:opacity-100 group-hover:translate-y-0 
                                              group-hover:translate-x-0 transition-all duration-200" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-dark-500">
            © {currentYear} {APP_NAME}. Built for Innovation Challenge.
          </p>
          <p className="text-xs text-dark-500 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-coral-500 fill-coral-500" /> for safer fitness
          </p>
        </div>

        {/* Disclaimer */}
        <div className="pb-6">
          <p className="text-[10px] text-dark-600 text-center leading-relaxed max-w-3xl mx-auto">
            Disclaimer: FitGuard AI provides fitness guidance based on computer vision analysis. 
            It is NOT a medical diagnosis system and should not replace professional medical advice. 
            Always consult a healthcare professional before starting any exercise program.
          </p>
        </div>
      </div>
    </footer>
  );
}
