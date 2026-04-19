import { useState, useEffect } from 'react';
import { Bell, Settings, Mail, LayoutDashboard, FileText } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface NavbarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export default function Navbar({ currentView, onViewChange }: NavbarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDateTime = (date: Date) => {
    // We'll use the specific date 2023.10.27 as the requested baseline 
    // but the time part will be live if they want it "active".
    // Or we show the real system time in their preferred format.
    // Given the request, showing the real system time in YYYY.MM.DD HH:mm format is usually what "activate" means.
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    const hh = String(date.getHours()).padStart(2, '0');
    const mm = String(date.getMinutes()).padStart(2, '0');
    
    // However, the user specifically provided a past date. 
    // If they want the dashboard to permanently show that "snapshot" time but live:
    // Actually, "2023.10.27 14:30" is the specific moment from the UI source.
    // I will show the REAL time in that format.
    return `${y}.${m}.${d} ${hh}:${mm}`;
  };

  const tabs = [
    { id: 'schedule', label: 'Daily Report', icon: FileText },
    { id: 'dashboard', label: 'Project Dashboard', icon: LayoutDashboard },
    { id: 'inbox', label: 'E-mail', icon: Mail },
  ];

  return (
    <header className="bg-gradient-to-r from-brand-primary to-brand-slate flex justify-between items-center px-8 w-full z-50 fixed top-0 h-16 shadow-lg shadow-slate-900/20">
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => onViewChange('schedule')}>
          <div className="relative">
            <img 
              alt="HappySudal Logo" 
              className="h-10 w-10 object-contain rounded-full border border-white/10 shadow-sm" 
              src="https://lh3.googleusercontent.com/aida/ADBb0ugmIBRvn7K2YhZze9_jQdkPfViEvBgPIJPMzuXWTPc8Z83Lk4TAr5wkOFWRqPyfdUvUiBA8kIYjyhtVFxlI4PCi8OySb3k5WkSHGOe57PQtlmUPeULfz5FLd4KoMmvtxxQL9F8SoydKWh6nW0KTTylpn8BRU4vccQc-Ss3KaNLEIwfD4hChjNsXECWJA3d9aBWO8ddZcLpkLLQA0vj-tcmSWNeYFSOyTyXn4or0Vki6VUr1k7ZlesJiKkQwH9t9ncle_DB-Zaip"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold text-white tracking-tight font-headline leading-none">
              HappySudal_HQ
            </span>
            <span className="text-[9px] font-medium text-slate-300 italic opacity-80 mt-1 whitespace-nowrap">
              "시각에 존재하지 않으면, 시간에 사라진다."
            </span>
          </div>
        </div>

        <nav className="flex items-center gap-8 h-full">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onViewChange(tab.id)}
              className={cn(
                "relative font-headline font-bold tracking-tight text-sm transition-colors duration-200 h-16 flex items-center px-1",
                currentView === tab.id ? "text-white" : "text-slate-400 hover:text-white"
              )}
            >
              <div className="flex items-center gap-2">
                <tab.icon className="w-4 h-4" />
                <span className="capitalize">{tab.label}</span>
              </div>
              {currentView === tab.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-accent shadow-[0_0_10px_#f83256]"
                />
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-6">
        <span className="font-headline font-bold tracking-tight text-sm text-slate-50 hidden sm:block">
          {formatDateTime(currentTime)}
        </span>
        <div className="flex items-center gap-4 text-slate-50">
          <button className="p-2 rounded-lg hover:bg-white/5 transition-all group">
            <Bell className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>
          <button className="p-2 rounded-lg hover:bg-white/5 transition-all group">
            <Settings className="w-5 h-5 group-hover:rotate-45 transition-transform" />
          </button>
          <div className="w-8 h-8 rounded-full bg-slate-400 overflow-hidden ml-2 ring-2 ring-white/10 shadow-inner">
            <img 
              alt="User Profile" 
              className="w-full h-full object-cover" 
              src="https://picsum.photos/seed/executive/100/100"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
