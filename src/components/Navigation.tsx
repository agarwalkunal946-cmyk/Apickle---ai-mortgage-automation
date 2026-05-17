import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Rocket, LayoutDashboard, FileText, ShieldCheck, Activity, Users, Info, Mail, LogIn, ChevronDown, User as UserIcon } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocalStorage } from '../hooks/useLocalStorage';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Demo', path: '/demo' },
  { name: 'Architecture', path: '/architecture' },
  { name: 'Applications', path: '/applications' },
  { name: 'Lenders', path: '/lenders' },
  { name: 'Policies', path: '/policies' },
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'About', path: '/about' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { user, logout } = useLocalStorage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "glass shadow-2xl py-3" : "bg-transparent py-5"
    )}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-cyan rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(0,242,255,0.4)] group-hover:scale-110 transition-transform">
            <Rocket className="text-brand-midnight" size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-brand-cyan">
            APICKLE
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-cyan",
                location.pathname === link.path ? "text-brand-cyan" : "text-brand-silver/70"
              )}
            >
              {link.name}
            </Link>
          ))}
          
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="glass px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 hover:bg-white/10 transition-colors">
                <UserIcon size={14} />
                {user.name}
              </Link>
              <button 
                onClick={logout}
                className="text-xs text-brand-silver/50 hover:text-white transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="bg-brand-cyan text-brand-midnight px-6 py-2 rounded-full text-sm font-bold hover:shadow-[0_0_25px_rgba(0,242,255,0.6)] transition-all">
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-white">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-40 bg-brand-midnight/95 backdrop-blur-2xl flex flex-col p-8 lg:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <Rocket className="text-brand-cyan" size={32} />
              <button onClick={() => setIsOpen(false)}><X className="text-white" size={32} /></button>
            </div>
            
            <div className="flex flex-col gap-6">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={link.path}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl font-bold hover:text-brand-cyan transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-4">
              <Link to="/demo" onClick={() => setIsOpen(false)} className="w-full py-4 glass rounded-xl text-center font-bold">Live Demo</Link>
              <Link to="/dashboard" onClick={() => setIsOpen(false)} className="w-full py-4 bg-brand-cyan text-brand-midnight rounded-xl text-center font-bold">Dashboard</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="py-20 border-t border-white/5 bg-brand-midnight relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-cyan to-transparent opacity-20" />
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Rocket className="text-brand-cyan" size={28} />
            <span className="text-2xl font-bold tracking-tight">APICKLE</span>
          </div>
          <p className="text-brand-silver/50 text-sm leading-relaxed">
            Revolutionizing mortgage automation with structured data capture, AI-driven policy reasoning, and seamless execution. 
          </p>
          <div className="flex gap-4">
            {['twitter', 'linkedin', 'github'].map(social => (
              <div key={social} className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-white/10 cursor-pointer transition-colors">
                <span className="text-xs capitalize">{social[0]}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Platform</h4>
          <ul className="space-y-4 text-sm text-brand-silver/60">
            <li className="hover:text-brand-cyan cursor-pointer transition-colors">Mystro Capture</li>
            <li className="hover:text-brand-cyan cursor-pointer transition-colors">Decision Engine</li>
            <li className="hover:text-brand-cyan cursor-pointer transition-colors">Broker Workflow</li>
            <li className="hover:text-brand-cyan cursor-pointer transition-colors">API Resources</li>
          </ul>
        </div>

        <div>
           <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Company</h4>
           <ul className="space-y-4 text-sm text-brand-silver/60">
            <li className="hover:text-brand-cyan cursor-pointer transition-colors">About Us</li>
            <li className="hover:text-brand-cyan cursor-pointer transition-colors">Contact</li>
            <li className="hover:text-brand-cyan cursor-pointer transition-colors">Privacy Policy</li>
            <li className="hover:text-brand-cyan cursor-pointer transition-colors">Compliance</li>
          </ul>
        </div>

        <div className="glass p-6 rounded-2xl">
          <h4 className="font-bold mb-4 text-white">Subscribe to Demo</h4>
          <p className="text-xs text-brand-silver/50 mb-4">Get the latest MVP updates.</p>
          <div className="flex gap-2">
            <input className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs w-full focus:outline-none focus:border-brand-cyan transition-colors" placeholder="Email" />
            <button className="bg-brand-cyan text-brand-midnight px-4 py-2 rounded-lg font-bold text-xs">Join</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-brand-silver/30">© 2024 APICKLE Platform Demo. All rights reserved.</p>
        <div className="px-4 py-1 glass rounded-full text-[10px] text-brand-amber font-mono animate-pulse">
           DEMO ONLY - NOT FINANCIAL ADVICE
        </div>
      </div>
    </footer>
  );
}
