import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Book, Search, Filter, History, ChevronRight, Tag, Info } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { cn } from '../lib/utils';

export function PolicyRulesPage() {
  const { policies } = useLocalStorage();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPolicies = policies.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass rounded-full text-[10px] font-bold text-brand-cyan uppercase tracking-widest border-brand-cyan/20">
            <Book size={10} /> Policy Knowledge Base
          </div>
          <h1 className="text-5xl font-black text-white tracking-tighter">Policy Rules</h1>
          <p className="text-brand-silver/50 max-w-2xl">
            View the underlying grounding policy rules used by the AI Decision layer. 
            All rules are version-controlled and synchronized with institutional standards.
          </p>
        </div>
        
        <div className="w-full lg:w-96 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-silver/30" size={18} />
          <input 
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-brand-cyan transition-all"
            placeholder="Search categories or rules..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPolicies.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group glass p-8 rounded-[2rem] border-white/5 hover:border-brand-cyan/20 transition-all cursor-default"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={cn(
                "p-3 rounded-xl",
                p.category === 'LVR' ? "bg-brand-cyan/10 text-brand-cyan" :
                p.category === 'Postcode' ? "bg-brand-amber/10 text-brand-amber" :
                "bg-white/5 text-brand-silver/40"
              )}>
                <Shield size={24} />
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black uppercase text-brand-silver/30 tracking-widest block">Version</span>
                <span className="text-xs font-mono text-brand-cyan">{p.version}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <div className="text-[10px] font-black uppercase text-brand-cyan tracking-widest">{p.category}</div>
                <h3 className="text-xl font-bold text-white group-hover:text-brand-cyan transition-colors">{p.title}</h3>
              </div>
              
              <p className="text-sm text-brand-silver/50 leading-relaxed min-h-[3rem]">
                {p.description}
              </p>

              <div className="pt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-bold text-brand-silver/30 uppercase tracking-widest">
                <div className="flex items-center gap-2">
                  <Tag size={10} /> Threshold: <span className="text-white">{p.threshold}</span>
                </div>
                <div className="flex items-center gap-2">
                   <History size={10} /> {p.lastUpdated}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {filteredPolicies.length === 0 && (
        <div className="py-20 text-center glass rounded-3xl">
           <Info size={48} className="mx-auto text-brand-silver/10 mb-4" />
           <h3 className="text-xl font-bold text-brand-silver/30">No matching policy rules found</h3>
        </div>
      )}
    </div>
  );
}
