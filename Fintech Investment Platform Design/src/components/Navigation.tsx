import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'insights', label: 'Insights' },
    { id: 'contact', label: 'Contact' }
  ];

  // Determine if we're on a page that starts with white background
  const isOnWhitePage = currentPage !== 'home';
  const shouldUseDarkNav = isOnWhitePage || isScrolled;

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        shouldUseDarkNav 
          ? 'bg-white/95 backdrop-blur-sm shadow-lg border-b border-gray-200' 
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            onClick={() => onPageChange('home')}
          >
            <div className="w-8 h-8 bg-emerald rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className={`font-bold text-xl transition-colors duration-300 ${
              shouldUseDarkNav ? 'text-navy' : 'text-white'
            }`}>FinTech</span>
          </motion.div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`nav-link transition-colors duration-300 ${
                  shouldUseDarkNav 
                    ? `text-navy hover:text-emerald ${currentPage === item.id ? 'text-emerald' : ''}` 
                    : `text-white hover:text-emerald ${currentPage === item.id ? 'text-emerald' : ''}`
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <motion.button
            className="hidden md:block bg-emerald text-white px-6 py-2 rounded-lg font-medium hover:bg-emerald/90 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onPageChange('get-started')}
          >
            Get Started
          </motion.button>

          {/* Mobile Menu Button */}
          <button className={`md:hidden transition-colors duration-300 ${
            shouldUseDarkNav ? 'text-navy' : 'text-white'
          }`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}