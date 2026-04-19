import { useState, FormEvent } from 'react';
import { RefreshCw, Calendar as CalendarIcon, Clock, AlertCircle, Code, ArrowRight, CheckCircle2, ChevronRight, CloudRain, MoreVertical, Plus, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface ScheduleItem {
  time: string;
  label: string;
  title: string;
  color: string;
  icon: any;
  iconColor: string;
}

export default function ScheduleView() {
  const [viewMode, setViewMode] = useState<'timeline' | 'calendar'>('timeline');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [items, setItems] = useState<ScheduleItem[]>([
    { time: "09:00", label: "Google Calendar • Internal", title: "HQ Morning Briefing & Strategy Alignment", color: "border-blue-500", icon: CalendarIcon, iconColor: "text-blue-600" },
    { time: "11:30", label: "Google Calendar • High Priority", title: "Client Presentation: Sudal Expansion Phase II", color: "border-brand-accent", icon: AlertCircle, iconColor: "text-brand-accent" },
    { time: "14:00", label: "Google Calendar • Development", title: "Infrastructure Audit & Technical Debt Review", color: "border-green-600", icon: Code, iconColor: "text-green-600" },
    { time: "16:45", label: "Review", title: "EOY Projection Model Validation", color: "border-outline-variant", icon: Clock, iconColor: "text-on-surface-variant" },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newItem, setNewItem] = useState({
    time: "10:00",
    title: "",
    label: "Manual Entry",
    priority: "Normal"
  });

  const handleAddItem = (e: FormEvent) => {
    e.preventDefault();
    const priorityColors: Record<string, { border: string; icon: any; iconColor: string }> = {
      'Normal': { border: 'border-surface-variant', icon: Clock, iconColor: 'text-on-surface-variant' },
      'Urgent': { border: 'border-brand-dim', icon: AlertCircle, iconColor: 'text-brand-dim' },
      'Critical': { border: 'border-brand-accent', icon: AlertCircle, iconColor: 'text-brand-accent' },
      'Development': { border: 'border-green-600', icon: Code, iconColor: 'text-green-600' },
    };

    const config = priorityColors[newItem.priority] || priorityColors['Normal'];

    const item: ScheduleItem = {
      time: newItem.time,
      label: newItem.label + (newItem.priority !== 'Normal' ? ` • ${newItem.priority}` : ''),
      title: newItem.title,
      color: config.border,
      icon: config.icon,
      iconColor: config.iconColor
    };

    setItems([...items, item].sort((a, b) => a.time.localeCompare(b.time)));
    setIsModalOpen(false);
    setNewItem({ time: "10:00", title: "", label: "Manual Entry", priority: "Normal" });
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDay = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());
  const monthName = currentDate.toLocaleString('en-US', { month: 'long' });
  const monthNum = String(currentDate.getMonth() + 1).padStart(2, '0');
  const yearNum = currentDate.getFullYear();

  const completedTasks = [
    { title: "UI Font Refinement (Plus Jakarta Sans)", info: "Completed at 10:45 • Typography System" },
    { title: "Global Letter Spacing Calibration", info: "Completed at 09:30 • Readability Overhaul" },
    { title: "Navbar Branding Reset (HappySudal_HQ)", info: "Completed at 09:15 • Visual Identity" },
    { title: "Footer & Legal Disclaimer Styling", info: "Completed at 08:45 • Component Finish" },
  ];

  const upcomingTasks = [
    { title: "Task Sync Logic Integration", time: "09:30 AM", priority: "Urgent", color: "border-brand-dim" },
    { title: "Calendar Event Interaction Setup", time: "11:00 AM", priority: "Normal", color: "border-surface-variant" },
    { title: "Daily Image Seed Logic", time: "02:30 PM", priority: "Normal", color: "border-surface-variant" },
    { title: "Multi-View Data Persistence", time: "05:00 PM", priority: "Critical", color: "border-brand-accent" },
  ];

  return (
    <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <section className="bg-surface-card p-8 shadow-[0_12px_40px_rgba(25,28,30,0.06)] relative overflow-hidden rounded-xl">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-dim"></div>
        <div className="flex justify-between items-end mb-8">
          <div className="space-y-1">
            <span className="font-bold text-[10px] tracking-tight text-on-surface-variant">Workspace View</span>
            <h1 className="font-headline text-3xl font-extrabold tracking-tight text-brand-primary">HappySudal Schedule</h1>
          </div>
          <div className="flex bg-surface-low rounded-lg p-1 relative w-[240px]">
            <button 
              onClick={() => setViewMode('timeline')}
              className={cn(
                "flex-1 flex items-center justify-center relative z-10 py-2 text-[11px] font-headline font-bold tracking-tight transition-colors duration-300",
                viewMode === 'timeline' ? "text-white" : "text-on-surface-variant hover:text-on-surface"
              )}
            >
              Timeline View
            </button>
            <button 
              onClick={() => setViewMode('calendar')}
              className={cn(
                "flex-1 flex items-center justify-center relative z-10 py-2 text-[11px] font-headline font-bold tracking-tight transition-colors duration-300",
                viewMode === 'calendar' ? "text-white" : "text-on-surface-variant hover:text-on-surface"
              )}
            >
              Calendar View
            </button>
            <motion.div 
              animate={{ 
                x: viewMode === 'timeline' ? 0 : '100%'
              }}
              transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
              className="absolute top-1 left-1 bottom-1 w-[calc(50%-4px)] bg-brand-primary rounded shadow-lg"
            />
          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-7 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-surface-low p-6 rounded-xl border border-surface-high">
              <h3 className="font-headline text-sm font-bold text-brand-primary mb-6">Focus Metrics</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-[11px] font-bold mb-2">
                    <span className="text-on-surface-variant font-headline font-bold">Daily Completion</span>
                    <span className="text-brand-primary">82%</span>
                  </div>
                  <div className="h-1.5 bg-surface-variant rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '82%' }} className="h-full bg-brand-accent"></motion.div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-bold mb-2">
                    <span className="text-on-surface-variant font-headline font-bold">Active Collaborators</span>
                    <span className="text-brand-primary">12</span>
                  </div>
                  <div className="h-1.5 bg-surface-variant rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '60%' }} className="h-full bg-brand-primary"></motion.div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden group shadow-lg">
              <img 
                alt="Office Environment" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                src="https://picsum.photos/seed/workspace/600/450"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-primary/10"></div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-low p-8 rounded-xl border border-surface-high">
            <div className="flex justify-between border-b border-surface-high pb-4 mb-6 items-center">
              <div className="flex gap-8">
                <span className="text-xs font-bold text-brand-accent border-b-2 border-brand-accent pb-4 -mb-[17px]">Today</span>
                <span className="text-xs font-bold text-on-surface-variant opacity-50 hover:opacity-100 cursor-pointer transition-opacity">Tomorrow</span>
                <span className="text-xs font-bold text-on-surface-variant opacity-50 hover:opacity-100 cursor-pointer transition-opacity">Weekly</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-card rounded-lg text-[10px] font-bold text-on-surface-variant shadow-sm border border-surface-high">
                  <RefreshCw className="w-3.5 h-3.5 text-brand-dim" />
                  <span>Synced with Google Calendar</span>
                </div>
                <span className="text-[11px] font-bold text-on-surface-variant opacity-70">
                  {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
            </div>
            
            <div className="min-h-[400px]">
              <AnimatePresence mode="wait">
                {viewMode === 'timeline' ? (
                  <motion.div 
                    key="timeline"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <AnimatePresence mode="popLayout">
                      {items.map((item, idx) => (
                        <motion.div 
                          key={item.time + item.title}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex gap-6 items-start group"
                        >
                          <span className="w-12 text-[11px] font-bold text-on-surface-variant pt-2.5 opacity-60">{item.time}</span>
                          <div className={cn("flex-1 p-4 bg-surface-card border-l-4 shadow-sm group-hover:shadow-md transition-shadow rounded-r-lg", item.color)}>
                            <div className="flex justify-between items-start">
                              <div>
                                <span className={cn("text-[10px] font-bold tracking-tight", item.iconColor)}>{item.label}</span>
                                <p className="text-sm font-bold text-brand-primary mt-1">{item.title}</p>
                              </div>
                              <item.icon className={cn("w-4 h-4", item.iconColor)} />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                    
                    <motion.button 
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => setIsModalOpen(true)}
                      className="w-full py-4 border border-dashed border-surface-high rounded-xl text-[11px] font-bold tracking-tight text-on-surface-variant hover:bg-white hover:text-brand-primary transition-all flex items-center justify-center gap-2 group"
                    >
                      <Plus size={14} className="group-hover:rotate-90 transition-transform" />
                      Add New Schedule Entry
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="calendar"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="h-full flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-6 px-2">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 font-headline text-2xl font-extrabold bg-surface-low border-2 border-brand-primary/10 px-4 py-2 rounded-xl shadow-inner group hover:border-brand-accent/30 transition-colors">
                          <span className="text-brand-primary tabular-nums tracking-tight">{monthNum}</span>
                          <span className="text-brand-primary/10">/</span>
                          <span className="text-brand-accent tabular-nums tracking-tight">{yearNum}</span>
                        </div>
                        <div className="flex bg-surface-low rounded-lg p-1 border border-surface-high">
                          <button onClick={prevMonth} className="p-1 px-2 hover:bg-white rounded transition-colors text-brand-primary">
                            <ChevronRight className="w-4 h-4 rotate-180" />
                          </button>
                          <button onClick={nextMonth} className="p-1 px-2 hover:bg-white rounded transition-colors text-brand-primary">
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <button 
                        onClick={() => setCurrentDate(new Date())}
                        className="text-[11px] font-bold tracking-tight text-brand-accent hover:underline"
                      >
                        Today
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-px bg-surface-high rounded-xl overflow-hidden border border-surface-high">
                      {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
                        <div key={day} className="bg-surface-low py-3 text-center text-[9px] font-black text-on-surface-variant tracking-normal">{day}</div>
                      ))}
                      
                      {/* Empty cells for padding */}
                      {Array.from({ length: firstDay }).map((_, i) => (
                        <div key={`empty-${i}`} className="bg-surface-low/30 p-2 h-24" />
                      ))}

                      {/* Actual days */}
                      {Array.from({ length: daysInMonth }).map((_, i) => {
                        const day = i + 1;
                        const isToday = day === new Date().getDate() && 
                                      currentDate.getMonth() === new Date().getMonth() && 
                                      currentDate.getFullYear() === new Date().getFullYear();
                        
                        // Pseudo-random events for other months, specific ones for the requested Oct 27
                        const hasEvent = [5, 12, 18, 25, 27].includes(day);

                        return (
                          <div key={day} className="bg-white p-2 h-24 relative hover:bg-surface-low transition-colors cursor-pointer group">
                            <span className={cn(
                              "text-xs font-bold",
                              isToday ? "text-white h-6 w-6 flex items-center justify-center bg-brand-accent rounded-full shadow-sm" : "text-on-surface-variant opacity-60"
                            )}>
                              {day}
                            </span>
                            {hasEvent && (
                              <div className="mt-2 space-y-1">
                                <div className="h-1 w-full bg-brand-primary/50 rounded-full" />
                                <div className="text-[8px] font-bold text-brand-primary truncate leading-none">
                                  {day === 27 && isToday ? "Active Projects" : "Scheduled"}
                                </div>
                              </div>
                            )}
                            <div className="absolute inset-0 border-2 border-brand-accent opacity-0 group-hover:opacity-20 transition-opacity" />
                          </div>
                        );
                      })}
                    </div>
                    <p className="text-[10px] font-bold text-on-surface-variant mt-4 text-center italic opacity-60">
                      Select a date in {monthName} to view detailed directory assignments.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* Add Schedule Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-brand-primary/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-surface-high"
            >
              <div className="p-8 border-b border-surface-high flex justify-between items-center bg-surface-low/30">
                <div>
                  <h2 className="text-2xl font-extrabold font-headline text-brand-primary tracking-tight">Add Assignment</h2>
                  <p className="text-[11px] font-bold text-on-surface-variant tracking-tight mt-1">Manual Directory Insert</p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-surface-high rounded-full transition-colors text-on-surface-variant"
                >
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={handleAddItem} className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-tight text-on-surface-variant">Time Sequence</label>
                    <input 
                      type="time" 
                      required
                      value={newItem.time}
                      onChange={e => setNewItem({...newItem, time: e.target.value})}
                      className="w-full bg-surface-low border border-surface-high rounded-lg px-4 py-3 text-sm font-bold text-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-tight text-on-surface-variant">Priority Tier</label>
                    <select 
                      value={newItem.priority}
                      onChange={e => setNewItem({...newItem, priority: e.target.value})}
                      className="w-full bg-surface-low border border-surface-high rounded-lg px-4 py-3 text-sm font-bold text-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option>Normal</option>
                      <option>Urgent</option>
                      <option>Critical</option>
                      <option>Development</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-tight text-on-surface-variant">Assignment Label</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Google Calendar • Sync"
                    value={newItem.label}
                    onChange={e => setNewItem({...newItem, label: e.target.value})}
                    className="w-full bg-surface-low border border-surface-high rounded-lg px-4 py-3 text-sm font-bold text-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-tight text-on-surface-variant">Task/Meeting Title</label>
                  <textarea 
                    required
                    placeholder="Describe the objective..."
                    value={newItem.title}
                    onChange={e => setNewItem({...newItem, title: e.target.value})}
                    rows={3}
                    className="w-full bg-surface-low border border-surface-high rounded-lg px-4 py-3 text-sm font-bold text-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all resize-none"
                  />
                </div>

                <div className="pt-4 flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-4 px-6 border border-surface-high rounded-xl text-[11px] font-headline font-bold tracking-tight text-on-surface-variant hover:bg-surface-low transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-4 px-6 bg-brand-primary text-white rounded-xl text-[11px] font-headline font-bold tracking-tight hover:bg-brand-primary/90 transition-all shadow-lg shadow-brand-primary/20"
                  >
                    Commit Assignment
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="bg-surface-low p-8 rounded-xl border border-surface-high relative overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-headline text-xl font-extrabold tracking-tight text-brand-primary">Completed Tasks</h2>
            <span className="bg-brand-primary/5 text-brand-primary text-[10px] font-bold px-3 py-1 rounded-full">Yesterday's Work</span>
          </div>
          <div className="space-y-3">
            {completedTasks.map((task, idx) => (
              <div key={idx} className="bg-surface-card p-4 flex items-center gap-4 transition-all hover:translate-x-1 rounded-xl shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-brand-accent" fill="currentColor" fillOpacity={0.1} />
                <div className="flex-1">
                  <p className="text-sm font-bold text-brand-primary">{task.title}</p>
                  <span className="text-[10px] text-on-surface-variant opacity-60 font-medium">{task.info}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-surface-high text-right">
            <button className="text-[11px] font-bold text-on-surface-variant hover:text-brand-primary flex items-center gap-2 ml-auto transition-colors group">
              View Full Archive <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </section>

        <section className="bg-surface-card p-8 rounded-xl border border-surface-high shadow-[0_12px_40px_rgba(25,28,30,0.06)] relative overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-headline text-xl font-extrabold tracking-tight text-brand-primary">Upcoming Tasks</h2>
            <span className="bg-brand-accent/5 text-brand-accent text-[10px] font-bold px-3 py-1 rounded-full">Planned Work</span>
          </div>
          <div className="space-y-4">
            {upcomingTasks.map((task, idx) => (
              <div key={idx} className={cn("group border-l-2 pl-5 py-1.5 transition-all hover:border-l-4", task.color)}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-bold text-brand-primary group-hover:text-brand-accent transition-colors">{task.title}</p>
                    <div className="flex gap-4 mt-1.5 items-center">
                      <span className="text-[10px] text-on-surface-variant flex items-center gap-1.5 font-medium">
                        <Clock className="w-3.5 h-3.5 opacity-60" /> {task.time}
                      </span>
                      <span className={cn("text-[10px] font-bold tracking-tight", 
                        task.priority === 'Critical' ? 'text-brand-accent' : 
                        task.priority === 'Urgent' ? 'text-brand-dim' : 'text-on-surface-variant opacity-60'
                      )}>{task.priority}</span>
                    </div>
                  </div>
                  <button className="p-1 text-surface-high hover:text-brand-primary transition-colors">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-4 border border-dashed border-surface-high rounded-xl text-[11px] font-headline font-extrabold tracking-tight text-on-surface-variant/60 hover:bg-surface-low hover:text-brand-primary transition-all">
            + Add Future Assignment
          </button>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-brand-primary/95 p-10 rounded-2xl text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/10 blur-[100px] rounded-full -mr-32 -mt-32"></div>
          <div className="flex justify-between items-start mb-10 relative z-10">
            <div>
              <h3 className="font-headline font-extrabold text-2xl tracking-tight">Infrastructure Pulse</h3>
              <p className="text-xs text-slate-400 mt-2 font-medium">Real-time status: Global Server Cluster Node_A01</p>
            </div>
            <span className="bg-brand-accent/20 text-brand-accent px-3 py-1 text-[10px] font-bold rounded-lg border border-brand-accent/30 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-ping"></span>
              ACTIVE
            </span>
          </div>
          <div className="flex gap-1.5 h-20 items-end">
            {[20, 45, 30, 65, 100, 55, 35, 50, 25, 80, 40, 60, 90, 30].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.5 + i * 0.05, duration: 1 }}
                className={cn("flex-1 rounded-t-sm", i === 4 ? "bg-brand-accent" : "bg-white/20")}
              />
            ))}
          </div>
        </div>

        <section className="bg-brand-dim/5 p-10 rounded-2xl flex flex-col justify-between border border-brand-dim/10 shadow-lg">
          <div>
            <h3 className="font-headline font-bold text-sm tracking-[0.05em] text-on-surface-variant opacity-60 mb-6">Ambient Condition</h3>
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center">
                <CloudRain className="w-10 h-10 text-brand-primary" />
              </div>
              <div>
                <p className="text-4xl font-extrabold font-headline text-brand-primary tracking-tight">18°C</p>
                <p className="text-xs text-on-surface-variant font-medium mt-1">Seoul, KR</p>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-surface-high">
            <p className="text-[10px] font-bold text-brand-accent tracking-tight mb-2">Office Recommendation</p>
            <p className="text-xs font-semibold leading-relaxed text-brand-primary">
              Outdoor meeting spaces available until 17:30. 
              <br/>
              <span className="opacity-60">Sunset expected at 17:42. (Humidity 54%)</span>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
