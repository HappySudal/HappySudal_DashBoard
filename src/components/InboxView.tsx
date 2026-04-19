import { useState, FormEvent } from 'react';
import { Mail, MoreVertical, Trash2, Briefcase, AtSign, Inbox, Send, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface Email {
  id: string;
  sender: string;
  subject: string;
  snippet: string;
  time: string;
  unread: boolean;
}

interface AccountSectionProps {
  key?: string;
  email: string;
  type: string;
  count: string;
  icon: any;
  accentColor: string;
  emails: Email[];
}

function AccountSection({ email, type, count, icon: Icon, accentColor, emails }: AccountSectionProps) {
  return (
    <section className="bg-surface-card rounded-xl shadow-[0_12px_40px_rgba(25,28,30,0.06)] overflow-hidden flex flex-col h-[400px]">
      <div className={cn("px-6 py-4 bg-surface-low flex justify-between items-center border-l-4", accentColor)}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-brand-primary flex items-center justify-center text-white">
            <Icon size={20} />
          </div>
          <div>
            <h2 className="font-headline font-bold text-on-surface leading-none">{email}</h2>
            <p className="text-[10px] font-bold uppercase tracking-tight text-on-surface-variant mt-1.5">{type}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded", 
            count.includes('UNREAD') ? "bg-brand-accent/10 text-brand-accent" : "bg-surface-high text-on-surface-variant"
          )}>
            {count}
          </span>
          <button className="text-on-surface-variant hover:bg-surface-variant p-1 rounded transition-colors">
            <MoreVertical size={18} />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto custom-scrollbar px-6">
        <div className="divide-y divide-surface-variant">
          {emails.map((mail, idx) => (
            <motion.div 
              key={mail.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group flex items-center gap-4 py-4 hover:bg-surface-base transition-colors cursor-pointer"
            >
              <div className={cn("w-2 h-2 rounded-full shrink-0", mail.unread ? "bg-brand-accent animate-pulse" : "bg-transparent")} />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <span className={cn("text-sm truncate", mail.unread ? "font-bold text-on-surface" : "font-medium text-on-surface-variant")}>
                    {mail.sender}
                  </span>
                  <span className="text-[10px] text-on-surface-variant font-medium">{mail.time}</span>
                </div>
                <p className={cn("text-sm truncate", mail.unread ? "font-semibold text-on-surface" : "font-medium text-on-surface-variant")}>
                  {mail.subject}
                </p>
                <p className="text-xs text-on-surface-variant truncate opacity-70">{mail.snippet}</p>
              </div>
              <button className="opacity-0 group-hover:opacity-100 p-2 text-on-surface-variant hover:text-brand-accent transition-all">
                <Trash2 size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function InboxView() {
  const [accounts, setAccounts] = useState([
    {
      email: "acts38@acts38.com",
      type: "Primary Corporate",
      count: "5 Unread",
      icon: Inbox,
      accentColor: "border-brand-dim",
      emails: [
        { id: '1', sender: "Investment Board", subject: "Q4 Strategy Review & Budget Approval", snippet: "Please find the attached documents for the upcoming board meeting regarding...", time: "10:45 AM", unread: true },
        { id: '2', sender: "Legal Dept", subject: "Contract Renewal: Sudal Logistics", snippet: "The revised terms for the logistics agreement are ready for signature...", time: "Yesterday", unread: true },
        { id: '3', sender: "HR Department", subject: "Internal Workshop: UI/UX Trends", snippet: "Join us this Friday for a deep dive into the new design system...", time: "Oct 25", unread: true },
        { id: '4', sender: "Slack", subject: "New sign-in to your account", snippet: "We noticed a new sign-in from a Chrome browser on Windows...", time: "Oct 24", unread: true },
        { id: '5', sender: "AWS Billing", subject: "Your AWS invoice is available", snippet: "Account ending in 4921 has a new statement for the period of...", time: "Oct 23", unread: true },
      ]
    },
    {
      email: "ymkwon@acts38.com",
      type: "Secondary Corporate",
      count: "2 New",
      icon: AtSign,
      accentColor: "border-brand-slate",
      emails: [
        { id: '6', sender: "Project Sudal", subject: "Daily Sync Reminder", snippet: "Our sync session is moved to 4 PM due to the client call...", time: "1:15 PM", unread: true },
        { id: '7', sender: "GitHub", subject: "[PR] Updated tailwind-config for V2", snippet: "Changes requested on your pull request for the core layout...", time: "9:20 AM", unread: true },
        { id: '8', sender: "LinkedIn", subject: "See who's viewing your profile", snippet: "You had 14 new profile views this week. See the companies...", time: "Oct 26", unread: false },
        { id: '9', sender: "Medium Daily", subject: "Why Architecture Matters in SaaS", snippet: "The latest stories from your network on design and engineering...", time: "Oct 26", unread: false },
      ]
    },
    {
      email: "kym072806@gmail.com",
      type: "Personal Gmail",
      count: "UP TO DATE",
      icon: Mail,
      accentColor: "border-on-surface-variant",
      emails: [
        { id: '10', sender: "Apple Store", subject: "Your order is on the way!", snippet: "Track your shipment for the new MacBook Pro M3 Max...", time: "11:00 AM", unread: false },
        { id: '11', sender: "Netflix", subject: "New Arrival: The Art of Sudal", snippet: "Watch the new documentary about river otters today...", time: "Yesterday", unread: false },
        { id: '12', sender: "Bank of America", subject: "Statement Available", snippet: "Your October eStatement for account ending in 0806 is ready...", time: "Oct 26", unread: false },
      ]
    },
    {
      email: "jilra01@naver.com",
      type: "Naver Webmail",
      count: "12 UNREAD",
      icon: Mail,
      accentColor: "border-brand-accent",
      emails: [
        { id: '13', sender: "네이버 페이", subject: "결제 완료 안내", snippet: "배달의민족 결제가 정상적으로 처리되었습니다...", time: "2:30 PM", unread: true },
        { id: '14', sender: "네이버 지도", subject: "주간 방문 리포트", snippet: "지난 한 주간 가장 많이 방문한 장소들을 확인하세요...", time: "12:00 PM", unread: true },
        { id: '15', sender: "인터파크 투어", subject: "특가 항공권 알림", snippet: "인천발 오사카 항공권이 역대 최저가로 올라왔습니다...", time: "Oct 26", unread: true },
      ]
    }
  ]);

  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [composeData, setComposeData] = useState({ to: '', subject: '', body: '' });

  const handleCompose = (e: FormEvent) => {
    e.preventDefault();
    alert(`Success: Email drafted and "Sent" via virtual API to ${composeData.to}`);
    setIsComposeOpen(false);
    setComposeData({ to: '', subject: '', body: '' });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end mb-4">
        <div>
          <h1 className="font-headline text-3xl font-extrabold tracking-tight text-on-surface">Unified Inbox</h1>
          <p className="text-on-surface-variant text-sm mt-1">Aggregated feeds from your corporate and personal accounts.</p>
          <p className="text-on-surface-variant/70 text-[10px] mt-2 italic font-medium tracking-wide">Hagedorn-Neutrosophy Paradigm: "시각에 존재하지 않으면, 시간에 사라진다."</p>
        </div>
        <button 
          onClick={() => setIsComposeOpen(true)}
          className="bg-brand-primary text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 hover:bg-brand-primary/90 transition-all active:scale-95 shadow-lg shadow-brand-primary/20"
        >
          <Mail size={18} />
          Compose
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
        {accounts.map((acc) => (
          <AccountSection 
            key={acc.email} 
            email={acc.email}
            type={acc.type}
            count={acc.count}
            icon={acc.icon}
            accentColor={acc.accentColor}
            emails={acc.emails}
          />
        ))}
      </div>

      <AnimatePresence>
        {isComposeOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsComposeOpen(false)}
              className="absolute inset-0 bg-brand-primary/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-surface-high"
            >
              <div className="p-6 border-b border-surface-high flex justify-between items-center bg-surface-low/30">
                <h2 className="text-xl font-extrabold font-headline text-brand-primary">New Message</h2>
                <button onClick={() => setIsComposeOpen(false)} className="p-2 hover:bg-surface-high rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleCompose} className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-headline font-bold tracking-tight text-on-surface-variant">Recipient (To)</label>
                  <input 
                    type="email" 
                    required 
                    value={composeData.to}
                    onChange={e => setComposeData({...composeData, to: e.target.value})}
                    placeholder="acts38@acts38.com"
                    className="w-full bg-surface-low border border-surface-high rounded-lg px-4 py-2.5 text-sm font-bold text-brand-primary outline-none focus:ring-2 focus:ring-brand-primary/20" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-headline font-bold tracking-tight text-on-surface-variant">Subject</label>
                  <input 
                    type="text" 
                    required 
                    value={composeData.subject}
                    onChange={e => setComposeData({...composeData, subject: e.target.value})}
                    placeholder="Project Sudal Strategy"
                    className="w-full bg-surface-low border border-surface-high rounded-lg px-4 py-2.5 text-sm font-bold text-brand-primary outline-none focus:ring-2 focus:ring-brand-primary/20" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-headline font-bold tracking-tight text-on-surface-variant">Message</label>
                  <textarea 
                    rows={6} 
                    required
                    value={composeData.body}
                    onChange={e => setComposeData({...composeData, body: e.target.value})}
                    placeholder="Write your message here..."
                    className="w-full bg-surface-low border border-surface-high rounded-lg px-4 py-2.5 text-sm font-medium text-on-surface outline-none focus:ring-2 focus:ring-brand-primary/20 resize-none" 
                  />
                </div>
                <div className="pt-4 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setIsComposeOpen(false)}
                    className="flex-1 py-3 px-6 border border-surface-high rounded-xl text-xs font-headline font-bold tracking-tight text-on-surface-variant hover:bg-surface-low transition-all"
                  >
                    Discard
                  </button>
                  <button 
                    type="submit"
                    className="flex-[2] py-3 px-6 bg-brand-primary text-white rounded-xl text-xs font-headline font-bold tracking-tight hover:bg-brand-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/20"
                  >
                    <Send size={14} /> Send Message
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
