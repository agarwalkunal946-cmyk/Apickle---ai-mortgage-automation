import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, History, User, Activity, Smartphone, Server, Database } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { formatDate } from '../lib/utils';

export function AuditTrailPage() {
  const { auditLogs } = useLocalStorage();
  const [filter, setFilter] = useState('All');

  const filteredLogs = filter === 'All' ? auditLogs : auditLogs.filter(l => l.layer === filter);

  return (
    <div className="pt-32 pb-20 px-4 max-w-5xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass rounded-full text-[10px] font-bold text-brand-cyan uppercase tracking-widest border-brand-cyan/20">
            <Lock size={10} /> Immutable Audit Vault
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter">System Audit Trail</h1>
          <p className="text-brand-silver/50 max-w-md">Every decision, data capture event, and policy check is logged in our zero-trust ledger.</p>
        </div>
        
        <div className="flex gap-2 p-1 glass rounded-xl shrink-0 overflow-x-auto">
          {['All', 'Capture', 'Decision', 'Execution', 'System'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap",
                filter === f ? "bg-brand-cyan text-brand-midnight shadow-lg" : "text-brand-silver/50 hover:text-white"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredLogs.map((log, i) => (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group relative"
          >
            <div className="absolute top-0 left-0 bottom-0 w-[2px] bg-gradient-to-b from-brand-cyan/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="glass p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-start md:items-center hover:bg-white/[0.03] transition-all cursor-default">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <span className={cn(
                    "text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded border",
                    log.layer === 'Capture' ? "text-blue-400 border-blue-500/20 bg-blue-500/5" :
                    log.layer === 'Decision' ? "text-brand-cyan border-brand-cyan/20 bg-brand-cyan/5" :
                    log.layer === 'Execution' ? "text-brand-amber border-brand-amber/20 bg-brand-amber/5" :
                    "text-brand-silver/40 border-white/10 bg-white/5"
                  )}>
                    {log.layer}
                  </span>
                  <span className="text-[10px] text-brand-silver/20 font-mono">{log.id}</span>
                </div>
                <h4 className="text-white font-bold text-lg tracking-tight">{log.action}</h4>
                <p className="text-sm text-brand-silver/50 max-w-3xl leading-relaxed">{log.details}</p>
              </div>

              <div className="flex md:flex-col items-end gap-2 md:gap-1 shrink-0 w-full md:w-auto">
                 <div className="text-xs font-bold text-white tracking-widest flex items-center gap-2">
                    <User size={12} className="text-brand-cyan" /> {log.actor}
                 </div>
                 <div className="text-[10px] text-brand-silver/30 font-mono flex items-center gap-2">
                    <History size={10} /> {formatDate(log.timestamp)}
                 </div>
                 <div className="hidden md:block mt-2">
                    <div className="px-2 py-1 glass rounded text-[9px] font-mono text-brand-silver/40">
                       Policy: {log.policyVersion}
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

import { cn } from '../lib/utils';
