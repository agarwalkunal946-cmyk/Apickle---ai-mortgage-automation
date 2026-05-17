import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Rocket, Mail, MessageSquare, Globe, ArrowRight, CheckCircle2, ChevronRight, Loader2, Shield } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
      <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="space-y-12">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.9]">
            Talk to <span className="text-brand-cyan">Intelligence</span>.
          </h1>
          <p className="text-lg text-brand-silver/50 max-w-md">
            Interested in deploying APICKLE within your institution? Our implementation team is ready to architect your solution.
          </p>
        </div>

        <div className="space-y-8">
           {[
             { icon: Mail, label: "Institutional Inquiries", value: "partnerships@apickle.ai" },
             { icon: MessageSquare, label: "Developer Support", value: "dev@apickle.ai" },
             { icon: Globe, label: "Global HQ", value: "Sydney, Australia" }
           ].map((contact, i) => (
             <div key={i} className="flex gap-6 items-center">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-brand-cyan">
                   <contact.icon size={28} />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase text-brand-silver/30 tracking-widest">{contact.label}</div>
                  <div className="text-xl font-bold text-white">{contact.value}</div>
                </div>
             </div>
           ))}
        </div>
      </motion.div>

      <div className="glass p-8 md:p-12 rounded-[3.5rem] relative overflow-hidden border-white/5 shadow-2xl">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-brand-cyan to-transparent" />
        
        {submitted ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-20 text-center space-y-6">
             <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-500/30">
                <CheckCircle2 size={40} />
             </div>
             <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Message Secured</h2>
             <p className="text-brand-silver/50">Our technical team has prioritized your request. We'll be in touch within 4 hours.</p>
             <button onClick={() => setSubmitted(false)} className="text-brand-cyan text-sm font-bold uppercase tracking-widest hover:underline pt-4">Send another message</button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-brand-silver/40 uppercase tracking-widest ml-1">Full Name</label>
                   <input required className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-cyan outline-none transition-all placeholder:text-brand-silver/20" placeholder="John Citizen" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-brand-silver/40 uppercase tracking-widest ml-1">Work Email</label>
                   <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-cyan outline-none transition-all placeholder:text-brand-silver/20" placeholder="john@enterprise.com" />
                </div>
             </div>
             <div className="space-y-2">
                <label className="text-[10px] font-black text-brand-silver/40 uppercase tracking-widest ml-1">Subject / Institution</label>
                <input required className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-cyan outline-none transition-all" placeholder="Alpha Institutional Demo" />
             </div>
             <div className="space-y-2">
                <label className="text-[10px] font-black text-brand-silver/40 uppercase tracking-widest ml-1">How can we help?</label>
                <textarea required rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-cyan outline-none transition-all resize-none" placeholder="Tell us about your automation requirements..." />
             </div>

             <button 
              disabled={loading}
              className="w-full bg-brand-cyan text-brand-midnight py-6 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(0,242,255,0.4)] hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
             >
                {loading ? <Loader2 className="animate-spin" size={24} /> : "Transmit Request"}
                {!loading && <ChevronRight size={24} />}
             </button>

             <p className="text-[10px] text-center text-brand-silver/20 font-bold uppercase tracking-widest">
                Protected by zero-knowledge institutional grade encryption
             </p>
          </form>
        )}
      </div>
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useLocalStorage();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login("Demo Admin", "admin@apickle.ai");
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
       <div className="fixed inset-0 data-grid-bg opacity-10 pointer-events-none" />
       <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-cyan/5 blur-[150px] rounded-full pointer-events-none" />

       <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md glass p-10 rounded-[3rem] space-y-10 border-white/5 relative z-10">
          <div className="text-center space-y-4">
             <div className="w-20 h-20 bg-brand-cyan rounded-3xl mx-auto flex items-center justify-center shadow-[0_0_40px_rgba(0,242,255,0.3)] mb-8">
                <Rocket className="text-brand-midnight" size={32} />
             </div>
             <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase font-mono">Vault Access</h1>
             <p className="text-brand-silver/50 text-sm font-medium">Please enter your credentials to access the platform MVP.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
             <div className="space-y-4">
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-brand-silver/30 uppercase tracking-widest ml-1">Auth Identifier</label>
                   <input required type="email" defaultValue="admin@apickle.ai" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-cyan outline-none transition-all placeholder:text-brand-white/10" placeholder="user@institution.com" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-brand-silver/30 uppercase tracking-widest ml-1">Access Token</label>
                   <input required type="password" defaultValue="apickle2024" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-cyan outline-none transition-all" />
                </div>
             </div>

             <button 
               disabled={loading}
               className="w-full bg-brand-cyan text-brand-midnight py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(0,242,255,0.4)] transition-all disabled:opacity-50"
             >
                {loading ? <Loader2 className="animate-spin" size={20} /> : "Authorize"}
             </button>

             <div className="flex justify-between px-2">
                <label className="flex items-center gap-2 cursor-pointer group">
                   <input type="checkbox" className="w-4 h-4 accent-brand-cyan rounded bg-white/5 border-white/10" />
                   <span className="text-[10px] font-bold text-brand-silver/30 uppercase tracking-widest group-hover:text-brand-silver/50">Keep Secure</span>
                </label>
                <Link to="/signup" className="text-[10px] font-bold h-fit text-brand-cyan uppercase tracking-widest hover:underline">Request Account</Link>
             </div>
          </form>
       </motion.div>
    </div>
  );
}

export function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
       <div className="text-center space-y-8 glass p-12 rounded-[3.5rem] border-white/5 max-w-lg">
          <div className="w-20 h-20 bg-brand-amber/20 text-brand-amber rounded-full flex items-center justify-center mx-auto border border-brand-amber/30">
             <Shield size={40} />
          </div>
          <h2 className="text-3xl font-black text-white">Waitlist Only</h2>
          <p className="text-brand-silver/50 leading-relaxed">
            APICKLE is currently in private Alpha for select institutional partners. 
            New account creation is disabled while we scale our AI inference infrastructure.
          </p>
          <div className="flex flex-col gap-4">
            <Link to="/contact" className="bg-brand-cyan text-brand-midnight py-4 rounded-2xl font-black text-lg shadow-[0_0_20px_rgba(0,242,255,0.3)]">Join Public Waitlist</Link>
            <Link to="/login" className="text-brand-silver/40 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors">I have an access token</Link>
          </div>
       </div>
    </div>
  );
}
