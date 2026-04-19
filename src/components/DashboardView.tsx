import { useState } from 'react';
import { LayoutDashboard, MoreVertical, CheckCircle2, Copy, Database, Link as LinkIcon, AlertCircle, FileText, Activity, Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function DashboardView() {
  const [projects, setProjects] = useState([
    { id: 'PJT_001', name: 'Core_Alpha_Platform', path: '/99_Develop/01_Core', status: 'In Progress', statusColor: 'bg-brand-accent', progress: 65 },
    { id: 'PJT_002', name: 'Lex_Command_Center', path: '/99_Develop/02_Lex', status: 'Completed', statusColor: 'bg-green-500', progress: 100 },
    { id: 'PJT_003', name: 'Data_Relay_Module', path: '/99_Develop/03_Relay', status: 'In Progress', statusColor: 'bg-brand-accent', progress: 42 },
    { id: 'PJT_004', name: 'Auth_Gateway_v2', path: '/99_Develop/04_Security', status: 'On Hold', statusColor: 'bg-amber-500', progress: 15 },
    { id: 'PJT_005', name: 'UI_Kit_Refactor', path: '/99_Develop/05_Frontend', status: 'Completed', statusColor: 'bg-green-500', progress: 100 },
  ]);

  const handleUpdateProgress = (id: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === id && p.progress < 100) {
        const nextProgress = Math.min(100, p.progress + 10);
        return {
          ...p,
          progress: nextProgress,
          status: nextProgress === 100 ? 'Completed' : p.status,
          statusColor: nextProgress === 100 ? 'bg-green-500' : p.statusColor
        };
      }
      return p;
    }));
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-brand-primary mb-2 font-headline">99_Develop</h1>
          <p className="text-on-surface-variant font-bold flex items-center gap-2 text-sm opacity-70">
            <FileText className="w-4 h-4" />
            Master Repository / Active Project Stream
          </p>
        </div>
        <div className="bg-white px-6 py-4 rounded-xl border-l-4 border-brand-accent shadow-xl shadow-brand-accent/5 ring-1 ring-black/5">
          <span className="text-[10px] font-headline font-bold tracking-tight text-on-surface-variant block mb-1">External Access Point</span>
          <code className="text-sm text-brand-accent font-bold font-mono tracking-tight">\\99_Develop\02_Lex_Command_Center\02_Project_DashBoard\Project_DashBoard.htm</code>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 bg-brand-primary p-10 rounded-2xl shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-dim/5 blur-[80px] rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <span className="text-xs font-headline font-bold tracking-[0.1em] text-brand-dim mb-6 block">Deployment Velocity</span>
            <div className="text-7xl font-extrabold font-headline tracking-tighter text-white mb-4">84%</div>
            <p className="text-slate-400 text-sm leading-relaxed mb-10 font-medium">Aggregate progress across the 99_Develop directory. 4 projects are currently ahead of milestones.</p>
            <div className="flex gap-4">
              <button className="bg-white text-brand-primary px-6 py-2.5 rounded-lg text-xs font-bold tracking-tight hover:bg-slate-100 transition-all active:scale-95">Generate Report</button>
              <button className="text-white bg-white/10 px-6 py-2.5 rounded-lg text-xs font-bold tracking-tight hover:bg-white/20 transition-all backdrop-blur-sm">Audit Logs</button>
            </div>
          </div>
          <div className="absolute -bottom-8 -right-8 opacity-5 -rotate-12">
             <Activity className="w-48 h-48 text-white" />
          </div>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.filter(p => ['PJT_001', 'PJT_002'].includes(p.id)).map(p => (
            <div key={p.id} className={cn(
              "p-8 rounded-2xl shadow-[0_12px_40px_rgba(25,28,30,0.06)] flex flex-col justify-between border border-surface-high transition-all",
              p.status === 'Completed' ? "bg-surface-card ring-2 ring-green-500/5" : "bg-surface-card"
            )}>
              <div>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-lg font-bold font-headline text-brand-primary">{p.name}</h3>
                  <span className={cn(
                    "px-3 py-1 text-[10px] font-bold rounded-lg tracking-tight",
                    p.status === 'Completed' ? "bg-green-500/10 text-green-700" : "bg-brand-slate/10 text-brand-slate"
                  )}>{p.status}</span>
                </div>
                <div className="space-y-4 cursor-pointer group/progress" onClick={() => handleUpdateProgress(p.id)}>
                  <div className="w-full bg-surface-low h-2.5 rounded-full overflow-hidden shadow-inner relative">
                    <motion.div 
                      initial={false}
                      animate={{ width: `${p.progress}%` }} 
                      className={cn(
                        "h-full transition-colors", 
                        p.status === 'Completed' ? 'bg-green-500' : 'bg-brand-accent shadow-[0_0_8px_rgba(248,50,86,0.3)]'
                      )}
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/progress:opacity-100 transition-opacity">
                      <span className="text-[8px] font-black text-white uppercase bg-black/50 px-2 py-0.5 rounded-full">Click to advance</span>
                    </div>
                  </div>
                  <div className="flex justify-between text-[11px] font-bold text-on-surface-variant tracking-tight">
                    <span className="opacity-60">{p.status === 'Completed' ? 'Final Validation' : 'Optimization Stage'}</span>
                    <span className={cn(p.status === 'Completed' ? 'text-green-600' : 'text-brand-primary')}>{p.progress}%</span>
                  </div>
                </div>
              </div>
              <div className="mt-10 flex items-center justify-between border-t border-surface-high pt-6">
                {p.status === 'Completed' ? (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-[11px] font-bold tracking-tight">Verified Integrity</span>
                  </div>
                ) : (
                  <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full bg-surface-high border-2 border-white shadow-sm ring-1 ring-black/5 overflow-hidden">
                        <img src={`https://picsum.photos/seed/user${i}/32/32`} alt="user" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                  </div>
                )}
                <span className="text-[11px] text-on-surface-variant font-bold opacity-50 italic">
                  {p.status === 'Completed' ? "Archived: Oct 20" : "Last sync: 2h ago"}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-12 bg-surface-card rounded-2xl shadow-[0_12px_40px_rgba(25,28,30,0.06)] overflow-hidden border border-surface-high">
          <div className="p-8 border-b border-surface-high flex justify-between items-center bg-surface-low/30">
            <h2 className="text-2xl font-extrabold font-headline text-brand-primary tracking-tight">Repository Manifest</h2>
            <div className="flex gap-3">
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-surface-card rounded-lg text-[10px] font-bold text-on-surface-variant tracking-tight ring-1 ring-black/5 shadow-sm hover:bg-surface-low transition-colors">
                Filter: Active
              </button>
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-surface-card rounded-lg text-[10px] font-bold text-on-surface-variant tracking-tight ring-1 ring-black/5 shadow-sm hover:bg-surface-low transition-colors">
                Sort: Project ID
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-low/50">
                  <th className="px-8 py-5 text-[10px] font-headline font-bold tracking-tight text-brand-slate">Project ID</th>
                  <th className="px-8 py-5 text-[10px] font-headline font-bold tracking-tight text-brand-slate">Component Name</th>
                  <th className="px-8 py-5 text-[10px] font-headline font-bold tracking-tight text-brand-slate">Current Status</th>
                  <th className="px-8 py-5 text-[10px] font-headline font-bold tracking-tight text-brand-slate">Relative Progress</th>
                  <th className="px-8 py-5 text-[10px] font-headline font-bold tracking-tight text-brand-slate text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-high">
                {projects.filter(p => ['PJT_003', 'PJT_004', 'PJT_005'].includes(p.id)).map((p, idx) => (
                  <tr key={p.id} className="hover:bg-surface-low/30 transition-colors group">
                    <td className="px-8 py-6">
                      <span className="font-mono text-xs font-bold text-brand-accent bg-brand-accent/5 px-2.5 py-1.5 rounded-lg">{p.id}</span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-bold text-brand-primary group-hover:text-brand-accent transition-colors">{p.name}</span>
                        <span className="text-[10px] text-on-surface-variant opacity-60 font-mono">{p.path}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2.5">
                        <div className={cn("w-2 h-2 rounded-full", p.statusColor, p.status === 'In Progress' && "animate-pulse shadow-[0_0_8px_currentColor]")}></div>
                        <span className="text-[10px] font-extrabold tracking-tight text-brand-primary">{p.status}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4 cursor-pointer" onClick={() => handleUpdateProgress(p.id)}>
                        <div className="w-32 bg-surface-high h-1.5 rounded-full overflow-hidden shadow-inner">
                          <motion.div 
                            initial={false}
                            animate={{ width: `${p.progress}%` }} 
                            className={cn("h-full", p.status === 'Completed' ? 'bg-green-500' : 'bg-brand-primary')}
                          />
                        </div>
                        <span className="text-[11px] font-bold font-headline text-brand-primary">{p.progress}%</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="p-2 text-surface-high hover:text-brand-primary transition-all rounded-lg hover:bg-surface-low">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-12 flex flex-col md:flex-row gap-6">
          <div className="flex-1 bg-surface-low p-5 rounded-xl flex items-center gap-6 border border-surface-high">
            <div className="w-12 h-12 rounded-xl bg-brand-primary flex items-center justify-center text-white shadow-lg">
              <Database size={24} />
            </div>
            <div>
              <div className="text-[10px] font-bold tracking-[0.05em] text-brand-slate opacity-60">Core Server Cluster</div>
              <div className="text-sm font-extrabold text-brand-primary">Operational Status — 10.0.4.12</div>
            </div>
          </div>
          <div className="flex-1 bg-surface-low p-5 rounded-xl flex items-center gap-6 border border-surface-high">
            <div className="w-12 h-12 rounded-xl bg-brand-accent flex items-center justify-center text-white shadow-lg shadow-brand-accent/20">
              <LinkIcon size={24} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-bold tracking-[0.05em] text-brand-slate opacity-60">Linked System Path</div>
              <div className="text-sm font-extrabold text-brand-primary truncate">99_Develop\02_Lex_Command_Center\Assets...</div>
            </div>
            <button className="p-2.5 hover:bg-surface-high rounded-xl transition-all shadow-sm bg-white">
              <Copy size={16} className="text-brand-slate" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
