import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { HomeIcon, FileText, Brain, Sprout, Heart, Wallet, AlertTriangle, User, LogOut, Settings, Menu, X } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { icon: HomeIcon, label: 'Dashboard', path: '/dashboard' },
  { icon: FileText, label: 'Complaints', path: '/complaints' },
  { icon: Brain, label: 'AI Assistant', path: '/ai-assistant' },
  { icon: Sprout, label: 'Agriculture', path: '/agriculture' },
  { icon: Heart, label: 'Healthcare', path: '/healthcare' },
  { icon: Wallet, label: 'Banking', path: '/banking' },
  { icon: AlertTriangle, label: 'Emergency', path: '/emergency' },
];

export function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuthStore();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <header className={`bg-white fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'shadow-md' : 'border-b border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left section - Logo */}
            <div className="flex-shrink-0">
              <Link to="/dashboard" className="flex items-center">
                <img src="/GraminSevaLogo.png" alt="GraminSeva Logo" className="h-10" />
              </Link>
            </div>

            {/* Center section - Navigation (Desktop) */}
            <nav className="hidden md:flex items-center justify-center flex-1 px-8 space-x-2">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                      isActive 
                        ? 'bg-[#f58634] text-white transform scale-105' 
                        : 'text-gray-600 hover:bg-[#f58634]/5 hover:text-[#f58634] hover:scale-105'
                    }`}
                  >
                    <item.icon className="w-4 h-4 mr-2" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right section - User Profile & Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* User Profile (Desktop) */}
              <div className="hidden md:flex items-center relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-full hover:bg-[#f58634]/10 transition-all duration-200"
                >
                  <div className="w-8 h-8 bg-[#f58634]/10 rounded-full flex items-center justify-center">
                    <User className="w-3 h-3 text-[#f58634]" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">{user?.email || 'User'}</span>
                </button>

                {/* User Menu Dropdown */}
                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-48 top-full bg-white rounded-lg shadow-lg py-1 border border-gray-200"
                    >
                      <Link
                        to="/profile"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-[#f58634]/10 hover:text-[#f58634]"
                      >
                        <Settings className="w-4 h-4 mr-2" />
                        Settings
                      </Link>
                      <button
                        onClick={() => {
                          handleSignOut();
                          setIsUserMenuOpen(false);
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-[#f58634] hover:bg-[#f58634]/10"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-gray-600 hover:text-[#f58634] hover:bg-[#f58634]/10 transition-all duration-200"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white border-t border-gray-200"
            >
              <div className="px-4 py-3 space-y-1">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                        isActive
                          ? 'bg-[#f58634] text-white'
                          : 'text-gray-600 hover:bg-[#f58634]/10 hover:text-[#f58634]'
                      }`}
                    >
                      <item.icon className="w-5 h-5 mr-3" />
                      {item.label}
                    </Link>
                  );
                })}
                <div className="pt-2 border-t border-gray-200">
                  <Link
                    to="/profile"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:bg-[#f58634]/10 hover:text-[#f58634] rounded-lg"
                  >
                    <Settings className="w-5 h-5 mr-3" />
                    Settings
                  </Link>
                  <button
                    onClick={() => {
                      handleSignOut();
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center w-full px-4 py-3 text-sm font-medium text-[#a1cd47] hover:bg-[#a1cd47]/10 rounded-lg"
                  >
                    <LogOut className="w-5 h-5 mr-3" />
                    Sign out
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-16 p-8">
        {children}
      </main>
    </div>
  );
}