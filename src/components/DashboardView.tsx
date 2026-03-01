import React from 'react';
import { 
  Users, 
  Zap, 
  Clock, 
  Eye, 
  ChevronRight, 
  Mail, 
  Sparkles, 
  CheckCircle2, 
  Calendar,
  Filter,
  Plus
} from 'lucide-react';
import { motion } from 'motion/react';

export const DashboardView: React.FC = () => {
  const stats = [
    { label: 'Total Inquiries', value: '142', change: '+12%', trend: 'up' },
    { label: 'AI Automated', value: '89%', change: 'Last 24h', trend: 'neutral' },
    { label: 'Avg. Response', value: '42s', change: 'Instant', trend: 'up' },
    { label: 'Viewings', value: '18', change: 'Live', trend: 'neutral' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">The Control Tower</h2>
            <p className="text-slate-500 text-sm">Real-time oversight of active NYC listings</p>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-[8px] text-[13px] font-medium text-slate-900 hover:bg-slate-50 flex items-center gap-1.5">
              <Filter className="size-[16px]" /> Filter
            </button>
            <button className="px-3 py-1.5 bg-slate-900 text-white rounded-[8px] text-[13px] font-medium hover:bg-slate-800 flex items-center gap-1.5">
              <Plus className="size-[16px]" /> New Listing
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-[8px] p-3.5 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">{stat.label}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-900">{stat.value}</span>
                <span className={`${stat.trend === 'up' ? 'text-[#0bda50]' : 'text-slate-500'} text-[11px] font-semibold`}>{stat.change}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">Live Pipeline Preview</h3>
          <button className="text-[11px] font-semibold text-[#0bda50] flex items-center gap-0.5 hover:underline">
            Full Pipeline <ChevronRight className="size-[14px]" />
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4">
          <PipelinePreviewColumn 
            label="New" 
            count={12} 
            cards={[
              { name: 'Alex Thompson', source: 'StreetEasy', time: '2m ago', msg: 'Is this available for a July 1st move-in?', ai: 'AI Drafting...' },
              { name: 'Marcus Wright', source: 'Zillow', time: '15m ago', msg: 'Sent an inquiry about the parking spot.', ai: 'Response Pending' },
            ]} 
          />
          <PipelinePreviewColumn 
            label="AI Vetting" 
            count={5} 
            ai
            cards={[
              { name: 'David Chen', source: 'StreetEasy', time: '4h ago', status: 'Awaiting Proof of Income', ai: 'AI followed up 4h ago' },
            ]} 
          />
          <PipelinePreviewColumn 
            label="Review Required" 
            count={2} 
            cards={[
              { name: 'Jennifer W.', source: 'StreetEasy', income: '$180k Income', credit: '780', history: 'Clean', action: 'Approve Viewing' },
            ]} 
          />
          <PipelinePreviewColumn 
            label="Upcoming" 
            count={3} 
            cards={[
              { name: 'Sarah L. Viewing', date: 'Jun 12', time: '5:30 PM • 123 Clinton' },
            ]} 
          />
        </div>
      </div>
    </div>
  );
};

const PipelinePreviewColumn: React.FC<{ label: string; count: number; cards: any[]; ai?: boolean }> = ({ label, count, cards, ai }) => {
  return (
    <div className="flex flex-col gap-2 min-w-[260px] flex-1">
      <div className="flex items-center gap-2 mb-1 px-1">
        <span className="text-[11px] font-semibold text-slate-900">{label}</span>
        <span className="text-[11px] text-slate-500">{count}</span>
        {ai && <Sparkles className="size-[14px] text-purple-500" />}
      </div>
      {cards.map((card, i) => (
        <div key={i} className={`bg-white border border-slate-200 rounded-[8px] p-3 shadow-sm ${ai ? 'border-purple-100 bg-purple-50/10' : ''}`}>
          {card.source && (
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase ${card.source === 'StreetEasy' ? 'bg-[#00AB66]/10 text-[#00AB66] border-[#00AB66]/20' : 'bg-[#006AFF]/10 text-[#006AFF] border-[#006AFF]/20'}`}>
                {card.source}
              </span>
              {ai && (
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></div>
                  <span className="text-[9px] text-purple-600 font-bold uppercase">Active</span>
                </div>
              )}
              {!ai && <span className="text-[9px] text-slate-500">{card.time}</span>}
            </div>
          )}
          
          {card.date ? (
            <div className="flex items-center gap-3">
              <div className="bg-slate-50 border border-slate-200 text-slate-900 p-1 rounded text-center min-w-[36px]">
                <p className="text-[8px] font-bold text-slate-500 uppercase leading-none">Jun</p>
                <p className="text-sm font-bold leading-none mt-0.5">{card.date.split(' ')[1]}</p>
              </div>
              <div>
                <h4 className="font-semibold text-[12px] text-slate-900">{card.name}</h4>
                <p className="text-[10px] text-slate-500">{card.time}</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-0.5">
                {card.income && (
                  <div className="size-6 rounded-full bg-slate-200 bg-cover bg-center border border-slate-200" style={{ backgroundImage: 'url("https://picsum.photos/seed/jennifer/100/100")' }} />
                )}
                <div>
                  <h4 className="font-semibold text-[13px] text-slate-900 leading-tight">{card.name}</h4>
                  {card.income && <p className="text-[10px] text-slate-500 font-medium">{card.income}</p>}
                </div>
              </div>

              {card.status && (
                <div className="bg-purple-100/50 p-1.5 rounded mb-2">
                  <p className="text-[10px] text-purple-700 font-semibold">{card.status}</p>
                </div>
              )}

              {card.msg && <p className="text-[12px] text-slate-500 mb-3 line-clamp-1 italic">"{card.msg}"</p>}

              {card.credit && (
                <div className="grid grid-cols-2 gap-1.5 mb-3">
                  <div className="bg-white border border-slate-200 p-1.5 rounded text-center">
                    <p className="text-[8px] text-slate-500 uppercase font-bold">Credit</p>
                    <p className="text-[13px] font-bold text-[#0bda50]">{card.credit}</p>
                  </div>
                  <div className="bg-white border border-slate-200 p-1.5 rounded text-center">
                    <p className="text-[8px] text-slate-500 uppercase font-bold">History</p>
                    <p className="text-[13px] font-bold text-slate-900">{card.history}</p>
                  </div>
                </div>
              )}

              {card.ai && (
                <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-400">
                  <Mail className="size-[14px]" /> {card.ai}
                </div>
              )}

              {card.action && (
                <button className="w-full py-1.5 bg-slate-900 text-white text-[11px] font-semibold rounded hover:bg-slate-800 transition-colors">
                  {card.action}
                </button>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
};
