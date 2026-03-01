import React from 'react';
import { 
  LayoutDashboard, 
  Inbox, 
  Calendar, 
  Building2, 
  Settings, 
  Radar,
  ChevronDown,
  Bell
} from 'lucide-react';
import { ViewType } from '../types';

interface SidebarProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  onProfileClick?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange, onProfileClick }) => {
  const navItems = [
    { id: 'dashboard' as ViewType, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pipeline' as ViewType, label: 'Pipeline', icon: Inbox, badge: 3 },
    { id: 'calendar' as ViewType, label: 'Calendar', icon: Calendar },
    { id: 'listings' as ViewType, label: 'Listings', icon: Building2 },
    { id: 'settings' as ViewType, label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-56 bg-[#0B0C10] flex flex-col shrink-0 border-r border-slate-800 h-screen">
      <div className="p-4 mb-2">
        <div className="flex items-center gap-2 text-white">
          <div className="size-6 bg-[#0bda50] rounded flex items-center justify-center">
            <Radar className="text-black size-4 font-bold" />
          </div>
          <h1 className="text-sm font-semibold tracking-tight">Control Tower</h1>
        </div>
      </div>
      
      <nav className="flex-1 px-3 space-y-0.5">
        {navItems.map((item) => (
          <div
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`flex items-center gap-2.5 px-3 py-1.5 rounded-[6px] transition-all cursor-pointer text-sm font-medium relative ${
              activeView === item.id 
                ? 'bg-white/10 text-white' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon className="size-[18px]" />
            <span>{item.label}</span>
            {item.badge && (
              <span className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#0bda50]/20 text-[#0bda50] text-[10px] font-bold px-1.5 py-0.5 rounded">
                {item.badge}
              </span>
            )}
          </div>
        ))}
      </nav>

      <div className="p-3 mt-auto border-t border-slate-800/50">
        <div 
          onClick={onProfileClick}
          className="flex items-center gap-2.5 p-1.5 rounded-md hover:bg-white/5 transition-colors cursor-pointer"
        >
          <div 
            className="size-7 rounded-full bg-slate-700 bg-center bg-cover border border-white/10"
            style={{ backgroundImage: 'url("https://picsum.photos/seed/landlord/100/100")' }}
          />
          <div className="overflow-hidden">
            <p className="text-[11px] font-semibold text-white truncate">NYC Landlord Pro</p>
            <p className="text-[9px] text-slate-500 font-medium">Enterprise Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

interface TopBarProps {
  title: string;
  context?: string;
  aiStatus?: string;
}

export const TopBar: React.FC<TopBarProps> = ({ title, context, aiStatus }) => {
  return (
    <div className="bg-white border-b border-slate-200 py-2 px-6 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        <h2 className="text-sm font-bold text-slate-900">{title}</h2>
        {context && (
          <>
            <div className="h-4 w-px bg-slate-200"></div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-100 cursor-pointer hover:bg-slate-100 transition-colors">
              <Building2 className="size-[14px]" />
              <span>{context}</span>
              <ChevronDown className="size-[14px]" />
            </div>
          </>
        )}
      </div>
      
      <div className="flex items-center gap-3 text-xs">
        {aiStatus && (
          <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-2 py-1 rounded border border-green-100">
            <span className="flex h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></span>
            <span className="font-medium">{aiStatus}</span>
          </span>
        )}
        <button className="flex items-center gap-1 text-slate-500 hover:text-slate-900 transition-colors">
          <Bell className="size-[16px]" />
        </button>
      </div>
    </div>
  );
};
