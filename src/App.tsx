/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import InboxView from './components/InboxView';
import ScheduleView from './components/ScheduleView';
import DashboardView from './components/DashboardView';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState('schedule');

  const renderView = () => {
    switch (currentView) {
      case 'inbox':
        return <InboxView />;
      case 'dashboard':
        return <DashboardView />;
      case 'schedule':
      default:
        return <ScheduleView />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="pt-24 pb-20 px-4 sm:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 h-8 bg-surface-high border-t border-surface-variant px-8 flex justify-between items-center z-40 backdrop-blur-md bg-white/50">
        <div className="flex gap-4 items-center">
          <span className="text-[10px] font-bold text-on-surface-variant tracking-tight italic">
            Connection Status: Optimal
          </span>
          <div className="flex gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
          </div>
        </div>
        <div className="text-[10px] font-bold text-on-surface-variant tracking-tight italic">
          Storage: 42% used (42.1 GB of 100 GB)
        </div>
      </footer>

      <div className="py-12 mt-8 flex flex-col items-center justify-center gap-4 border-t border-surface-low bg-surface-low/30">
        <p className="text-[12px] text-on-surface-variant font-semibold tracking-[0.1em] text-center">
          All Right Reserved by <span className="text-brand-primary font-bold">HappySudal</span>
        </p>
      </div>
    </div>
  );
}
