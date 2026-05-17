import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Search, Filter, ArrowUpRight, User, MapPin, DollarSign, Calendar, Eye } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { StatusBadge, TrafficLightBadge } from '../components/CommonUI';
import { formatCurrency, formatDate, cn } from '../lib/utils';

export function ApplicationsPage() {
  const { applications } = useLocalStorage();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredApps = applications.filter(app => {
    const matchesSearch = app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) || app.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-white">Applications</h1>
          <p className="text-brand-silver/50">Manage and track your pipeline of automated lending decisions.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-silver/30" size={18} />
            <input 
              className="bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-brand-cyan w-full transition-all"
              placeholder="Search ID or Name..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-silver/30" size={18} />
            <select 
              className="bg-white/5 border border-white/10 rounded-xl pl-12 pr-8 py-3 outline-none focus:border-brand-cyan appearance-none transition-all"
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Proceed">Proceed</option>
              <option value="Escalate">Escalate</option>
              <option value="Decline">Decline</option>
            </select>
          </div>
        </div>
      </div>

      <div className="glass rounded-[2rem] overflow-hidden border-white/5 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="px-8 py-5 text-[10px] font-black uppercase text-brand-silver/40 tracking-widest">Application</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase text-brand-silver/40 tracking-widest">Financials</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase text-brand-silver/40 tracking-widest">LVR / Postcode</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase text-brand-silver/40 tracking-widest">Status</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase text-brand-silver/40 tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredApps.map((app, idx) => (
                <motion.tr 
                  key={app.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="hover:bg-white/[0.03] transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-brand-cyan/10 rounded-lg flex items-center justify-center text-brand-cyan font-bold text-xs">
                        {app.id.split('-')[1]}
                      </div>
                      <div>
                        <div className="text-white font-bold text-sm tracking-tight">{app.applicantName}</div>
                        <div className="text-[10px] text-brand-silver/30 font-mono">{app.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-white tracking-tight">{formatCurrency(app.loanAmount)}</div>
                      <div className="text-[10px] text-brand-silver/30">Income: {formatCurrency(app.income)}</div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                     <div className="flex items-baseline gap-2">
                        <span className={cn("text-sm font-bold", app.lvr > 85 ? "text-red-400" : "text-brand-cyan")}>{app.lvr}%</span>
                        <div className="flex items-center gap-1 text-[10px] text-brand-silver/40">
                           <MapPin size={10} /> {app.postcode}
                        </div>
                     </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <StatusBadge status={app.status} />
                      <div className="hidden sm:block">
                        <TrafficLightBadge light={app.trafficLight} />
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <Link 
                      to={`/applications/${app.id}`}
                      className="w-10 h-10 glass rounded-lg flex items-center justify-center text-brand-silver/50 hover:text-brand-cyan hover:border-brand-cyan/50 transition-all group-hover:scale-110"
                    >
                      <Eye size={18} />
                    </Link>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {filteredApps.length === 0 && (
            <div className="py-20 text-center space-y-4">
               <div className="text-brand-silver/20 font-black text-2xl uppercase tracking-widest">No Applications Found</div>
               <p className="text-brand-silver/40 text-sm">Adjust your filters or submit a new demo application.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
