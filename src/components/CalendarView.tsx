import React from 'react';
import { ChevronLeft, ChevronRight, Filter, RefreshCw, Clock, AlertCircle, Key, LogOut, Eye, MoreHorizontal } from 'lucide-react';
import { motion } from 'motion/react';

export const CalendarView: React.FC = () => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dates = Array.from({ length: 35 }, (_, i) => i - 1); // Mock dates for October

  return (
    <div className="flex-1 flex overflow-hidden bg-white">
      <div className="flex-1 flex flex-col border-r border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between shrink-0 bg-white">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">October 2024</h2>
            <div className="flex items-center bg-slate-100 rounded-[6px] p-0.5 border border-slate-200">
              <button className="p-1 hover:bg-white hover:shadow-sm rounded-[4px] transition-all text-slate-500 hover:text-slate-900">
                <ChevronLeft className="size-[18px]" />
              </button>
              <button className="p-1 hover:bg-white hover:shadow-sm rounded-[4px] transition-all text-slate-500 hover:text-slate-900">
                <ChevronRight className="size-[18px]" />
              </button>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="flex bg-slate-100 p-0.5 rounded-[8px] border border-slate-200">
              <button className="px-3 py-1 text-[12px] font-medium text-slate-900 bg-white shadow-sm rounded-[6px]">Month</button>
              <button className="px-3 py-1 text-[12px] font-medium text-slate-500 hover:text-slate-900 rounded-[6px]">Week</button>
              <button className="px-3 py-1 text-[12px] font-medium text-slate-500 hover:text-slate-900 rounded-[6px]">Day</button>
            </div>
            <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-[8px] text-[13px] font-medium text-slate-900 hover:bg-slate-50 flex items-center gap-1.5">
              <Filter className="size-[16px]" /> Filter
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50 shrink-0">
          {days.map(day => (
            <div key={day} className="py-2 text-center text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{day}</div>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-7 auto-rows-fr h-full min-h-[600px]">
            {dates.map((date, i) => (
              <div key={i} className={`border-r border-b border-slate-200 min-h-[120px] p-2 relative hover:bg-slate-50 transition-colors ${date < 1 ? 'bg-slate-50/30 text-slate-400' : ''}`}>
                <span className={`text-[12px] font-medium p-1 ${date === 9 ? 'text-blue-600 font-bold' : date < 1 ? 'text-slate-400' : 'text-slate-900'}`}>{date < 1 ? 30 + date : date}</span>
                
                {date === 30 && (
                  <div className="text-[10px] font-semibold px-1.5 py-0.5 rounded-[4px] border mb-1 truncate cursor-pointer bg-red-50 text-red-500 border-red-100 flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0"></div>
                    Move-out: 102A
                  </div>
                )}

                {date === 1 && (
                  <>
                    <div className="text-[10px] font-semibold px-1.5 py-0.5 rounded-[4px] border mb-1 truncate cursor-pointer bg-amber-50 text-amber-500 border-amber-100 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[10px]">attach_money</span>
                      Rent Due: All
                    </div>
                    <div className="text-[10px] font-semibold px-1.5 py-0.5 rounded-[4px] border mb-1 truncate cursor-pointer bg-emerald-50 text-emerald-500 border-emerald-100 flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0"></div>
                      Move-in: Unit 4B
                    </div>
                  </>
                )}

                {date === 2 && (
                  <div className="text-[10px] font-semibold px-1.5 py-0.5 rounded-[4px] border mb-1 truncate cursor-pointer bg-blue-50 text-blue-500 border-blue-100 flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0"></div>
                    2pm: Alex T.
                  </div>
                )}

                {date === 9 && (
                  <div className="text-[10px] font-semibold px-1.5 py-0.5 rounded-[4px] border mb-1 truncate cursor-pointer bg-blue-50 text-blue-500 border-blue-100 flex items-center gap-1 ring-1 ring-blue-200">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0"></div>
                    4:30pm: David C.
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-80 bg-[#F9FAFB] border-l border-slate-200 flex flex-col shrink-0">
        <div className="p-4 border-b border-slate-200 bg-white">
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-slate-900">Upcoming Schedule</h3>
              <MoreHorizontal className="text-slate-500 size-[18px] cursor-pointer" />
            </div>
            <div className="flex gap-2">
              <button className="flex-1 py-1.5 px-2 bg-white border border-slate-200 rounded-[6px] text-[11px] font-medium text-slate-900 hover:bg-slate-50 flex items-center justify-center gap-1.5 transition-colors">
                <RefreshCw className="size-[14px]" /> Sync iCal
              </button>
              <button className="flex-1 py-1.5 px-2 bg-slate-900 text-white rounded-[6px] text-[11px] font-medium hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-colors">
                <Clock className="size-[14px]" /> Set Hours
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">Today • Oct 9</p>
            <div className="space-y-3">
              <div className="flex gap-3 relative group">
                <div className="absolute left-[5px] top-6 bottom-[-12px] w-px bg-slate-200 group-last:hidden"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-1.5 shrink-0 ring-4 ring-white"></div>
                <div>
                  <p className="text-[13px] font-semibold text-slate-900">Viewing with David Chen</p>
                  <p className="text-[11px] text-slate-500">4:30 PM - 5:00 PM</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">123 Clinton Ave, Unit 2B</p>
                </div>
              </div>
              <div className="flex gap-3 relative group">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300 mt-1.5 shrink-0 ring-4 ring-white"></div>
                <div>
                  <p className="text-[13px] font-medium text-slate-400">Lease Prep</p>
                  <p className="text-[11px] text-slate-400">5:30 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">Tomorrow • Oct 10</p>
            <div className="space-y-3">
              <div className="flex gap-3 relative group">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500 mt-1.5 shrink-0 ring-4 ring-white"></div>
                <div>
                  <p className="text-[13px] font-semibold text-slate-900">Rent Due Warning</p>
                  <p className="text-[11px] text-amber-600 font-medium">Unit 3B is 5 days late</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">Next 7 Days</p>
            <div className="space-y-2">
              {[
                { title: 'Move-in: Unit 12B', date: 'Oct 11 • Friday', icon: Key, color: 'border-l-emerald-500', bg: 'bg-emerald-50', text: 'text-emerald-600' },
                { title: 'Jennifer W. Viewing', date: 'Oct 15 • 11:00 AM', icon: Eye, color: 'border-l-blue-500', bg: 'bg-blue-50', text: 'text-blue-600' },
                { title: 'Move-out: Unit 5C', date: 'Oct 18 • Friday', icon: LogOut, color: 'border-l-red-500', bg: 'bg-red-50', text: 'text-red-600' },
              ].map((item, i) => (
                <div key={i} className={`bg-white border border-slate-200 rounded-[8px] p-2.5 flex items-center gap-3 border-l-4 ${item.color} shadow-sm transition-all hover:shadow-md`}>
                  <div className={`${item.bg} p-1.5 rounded-md ${item.text}`}>
                    <item.icon className="size-[16px]" />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold text-slate-900">{item.title}</p>
                    <p className="text-[10px] text-slate-500">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 mt-auto">
          <div className="flex items-center justify-between text-[10px] text-slate-500">
            <span>Time zone: EST (New York)</span>
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> Live Sync</span>
          </div>
        </div>
      </div>
    </div>
  );
};
