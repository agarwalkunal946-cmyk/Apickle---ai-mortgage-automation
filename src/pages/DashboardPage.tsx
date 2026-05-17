import React from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, FileText, CheckCircle2, ChevronRight, Activity, TrendingUp, ShieldCheck, Zap } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { MetricCard, TrafficLightBadge, StatusBadge } from '../components/CommonUI';
import { formatCurrency, formatDate, cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export function DashboardPage() {
  const { applications, auditLogs } = useLocalStorage();

  const stats = {
    total: applications.length,
    proceed: applications.filter(a => a.status === 'Proceed').length,
    escalate: applications.filter(a => a.status === 'Escalate').length,
    decline: applications.filter(a => a.status === 'Decline').length,
    avgLvr: (applications.reduce((acc, a) => acc + a.lvr, 0) / applications.length).toFixed(1)
  };

  const chartData = [
    { name: 'Proceed', value: stats.proceed, color: '#22c55e' },
    { name: 'Escalate', value: stats.escalate, color: '#f59e0b' },
    { name: 'Decline', value: stats.decline, color: '#ef4444' }
  ];

  const recentApps = applications.slice(0, 5);

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-white">Admin Dashboard</h1>
          <p className="text-brand-silver/50">Real-time oversight of your automated lending ecosystem.</p>
        </div>
        <div className="flex gap-3">
           <div className="px-4 py-2 glass rounded-xl text-xs font-bold border-brand-cyan/20 text-brand-cyan">v2.4 Production Platform</div>
           <div className="px-4 py-2 glass rounded-xl text-xs font-bold border-green-500/20 text-green-400 flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Systems Nominal
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Total Applications" value={stats.total} icon={FileText} trend="up" />
        <MetricCard title="Decision Yield" value={`${((stats.proceed / stats.total) * 100).toFixed(0)}%`} subValue="Proceed Rate" icon={Zap} />
        <MetricCard title="Average LVR" value={`${stats.avgLvr}%`} subValue="Portfolio risk" icon={ShieldCheck} />
        <MetricCard title="Avg Reasoning Time" value="1.8s" subValue="Per decision" icon={Activity} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass p-8 rounded-3xl space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-xl text-white">Decision Distribution</h3>
            <div className="text-[10px] uppercase font-bold text-brand-silver/40 tracking-widest">Last 30 Days</div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0e1a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.6} stroke={entry.color} strokeWidth={2} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl space-y-6">
          <h3 className="font-bold text-xl text-white">Status Yield %</h3>
          <div className="h-[300px] w-full flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="space-y-3">
             {chartData.map((d, i) => (
                <div key={i} className="flex justify-between items-center text-sm">
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                      <span className="text-brand-silver/60">{d.name}</span>
                   </div>
                   <span className="font-bold text-white">{((d.value / stats.total) * 100).toFixed(0)}%</span>
                </div>
             ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Applications */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-xl text-white">Recent Activity</h3>
            <Link to="/applications" className="text-brand-cyan text-xs font-bold hover:underline">View All</Link>
          </div>
          <div className="space-y-4">
             {recentApps.map((app, i) => (
                <motion.div 
                  key={app.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-4 rounded-2xl flex items-center justify-between group hover:border-white/20 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={cn("w-1.5 h-8 rounded-full", app.status === 'Proceed' ? "bg-green-500" : app.status === 'Escalate' ? "bg-amber-500" : "bg-red-500")} />
                    <div>
                      <div className="text-sm font-bold text-white">{app.applicantName}</div>
                      <div className="text-[10px] text-brand-silver/30">{formatDate(app.dateSubmitted)}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-xs font-bold text-white">{formatCurrency(app.loanAmount)}</div>
                      <div className="text-[10px] text-brand-silver/40">{app.lvr}% LVR</div>
                    </div>
                    <ChevronRight size={16} className="text-brand-silver/20 group-hover:text-brand-cyan transition-colors" />
                  </div>
                </motion.div>
             ))}
          </div>
        </div>

        {/* Audit Mini Trail */}
        <div className="space-y-6">
          <h3 className="font-bold text-xl text-white">System Events</h3>
          <div className="glass p-8 rounded-3xl space-y-8 relative overflow-hidden">
             <div className="absolute top-0 bottom-0 left-[39px] w-[1px] bg-white/5" />
             {auditLogs.slice(0, 4).map((log, i) => (
                <div key={log.id} className="relative flex gap-6">
                   <div className="w-8 h-8 rounded-full glass flex items-center justify-center relative z-10 bg-brand-midnight">
                      <div className="w-2 h-2 rounded-full bg-brand-cyan" />
                   </div>
                   <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black uppercase text-brand-silver/40 tracking-widest">{log.layer}</span>
                        <span className="text-[10px] text-brand-silver/20">{formatDate(log.timestamp)}</span>
                      </div>
                      <div className="text-sm font-bold text-white">{log.action}</div>
                      <p className="text-xs text-brand-silver/40">{log.details}</p>
                   </div>
                </div>
             ))}
             <Link to="/audit" className="block text-center py-4 border-t border-white/5 text-xs font-bold text-brand-cyan hover:bg-white/5 transition-all">
                Access Full Audit Vault
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
