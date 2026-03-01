import React from 'react';
import { 
  X, 
  Edit2, 
  Sparkles, 
  Send, 
  Paperclip, 
  Smile,
  RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';
import { Lead } from '../types';

interface ChatSidebarProps {
  lead: Lead;
  onClose: () => void;
}

export const ChatSidebar: React.FC<ChatSidebarProps> = ({ lead, onClose }) => {
  return (
    <aside className="w-[360px] bg-white border-l border-slate-200 flex flex-col shrink-0 h-full">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-white z-10">
        <div className="flex items-center gap-3">
          <div 
            className="size-8 rounded-full bg-slate-200 bg-cover bg-center border border-slate-300"
            style={{ backgroundImage: 'url("https://picsum.photos/seed/jennifer/100/100")' }}
          />
          <div>
            <h3 className="text-sm font-bold text-slate-900">{lead.name}</h3>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
              <span>Online</span>
            </div>
          </div>
        </div>
        <div className="flex gap-1">
          <button className="p-1.5 hover:bg-slate-50 rounded text-slate-400 hover:text-slate-900 transition-colors">
            <Edit2 className="size-[18px]" />
          </button>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-50 rounded text-slate-400 hover:text-slate-900 transition-colors">
            <X className="size-[18px]" />
          </button>
        </div>
      </div>

      {/* AI Qualification Notes */}
      <div className="p-4 bg-slate-50/80 border-b border-slate-200">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="size-[16px] text-purple-600" />
          <span className="text-xs font-bold text-slate-900 uppercase tracking-wide">AI Qualification Notes</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-[8px] p-3 shadow-sm">
          <ul className="space-y-2">
            <li className="text-[11px] text-slate-500 flex items-start gap-2">
              <span className="text-green-500 text-[10px] mt-0.5">●</span>
              <span>Candidate has <strong className="text-slate-900">40x rent coverage</strong> based on verified income of $180k.</span>
            </li>
            <li className="text-[11px] text-slate-500 flex items-start gap-2">
              <span className="text-green-500 text-[10px] mt-0.5">●</span>
              <span>Credit score <strong className="text-slate-900">780</strong> is well above the building requirement (700).</span>
            </li>
            <li className="text-[11px] text-slate-500 flex items-start gap-2">
              <span className="text-green-500 text-[10px] mt-0.5">●</span>
              <span>No eviction history found in NY/NJ database.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
        <div className="text-center">
          <span className="text-[10px] font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-full">Today, 9:41 AM</span>
        </div>

        {/* Message In */}
        <div className="flex items-end gap-2">
          <div 
            className="size-6 rounded-full bg-slate-200 bg-cover bg-center shrink-0"
            style={{ backgroundImage: 'url("https://picsum.photos/seed/jennifer/100/100")' }}
          />
          <div className="bg-slate-100 text-slate-900 rounded-2xl rounded-tl-none px-3 py-2 text-xs max-w-[85%]">
            Hi, I just submitted my application documents. Did you receive the tax returns?
          </div>
        </div>

        {/* Message Out */}
        <div className="flex flex-col gap-1">
          <div className="flex items-end gap-2 justify-end">
            <div className="bg-blue-600 text-white rounded-2xl rounded-tr-none px-3 py-2 text-xs max-w-[85%]">
              Yes, Jennifer. The AI system has verified your 2023 Tax Returns. Everything looks good. We are just finalizing the credit check now.
            </div>
          </div>
          <span className="text-[9px] text-slate-400 text-right pr-2">AI Assistant • 9:42 AM</span>
        </div>

        {/* Message In */}
        <div className="flex items-end gap-2">
          <div 
            className="size-6 rounded-full bg-slate-200 bg-cover bg-center shrink-0"
            style={{ backgroundImage: 'url("https://picsum.photos/seed/jennifer/100/100")' }}
          />
          <div className="bg-slate-100 text-slate-900 rounded-2xl rounded-tl-none px-3 py-2 text-xs max-w-[85%]">
            Great! How long does that usually take? I'm hoping to sign by Friday.
          </div>
        </div>

        {/* AI Drafting */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 mb-1 px-2">
            <RefreshCw className="size-3 text-purple-500 animate-spin" />
            <span className="text-[9px] font-bold text-purple-600 uppercase">AI Drafting Response...</span>
          </div>
          <div className="flex items-end gap-2 justify-end">
            <div className="bg-purple-50 border border-purple-100 text-slate-700 rounded-2xl rounded-tr-none px-3 py-2 text-xs max-w-[85%] shadow-none">
              It should be completed within the hour. We can definitely aim for a Friday signing. I'll send the lease for review shortly.
            </div>
          </div>
          <div className="flex justify-end gap-2 pr-1 mt-1">
            <button className="text-[9px] font-semibold bg-white border border-slate-200 px-2 py-1 rounded hover:bg-slate-50 transition-colors">Edit</button>
            <button className="text-[9px] font-semibold bg-purple-600 text-white px-2 py-1 rounded hover:bg-purple-700 transition-colors">Approve & Send</button>
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="p-3 border-t border-slate-200 bg-white">
        <div className="relative">
          <input 
            className="w-full bg-slate-50 border border-slate-200 rounded-[8px] pl-3 pr-10 py-2.5 text-xs focus:ring-1 focus:ring-slate-400 focus:border-slate-400 outline-none transition-all placeholder:text-slate-400" 
            placeholder="Type a message or internal note..." 
            type="text" 
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
            <Send className="size-[18px]" />
          </button>
        </div>
        <div className="flex justify-between items-center mt-2 px-1">
          <div className="flex gap-2 text-slate-400">
            <Paperclip className="size-[16px] cursor-pointer hover:text-slate-600 transition-colors" />
            <Smile className="size-[16px] cursor-pointer hover:text-slate-600 transition-colors" />
          </div>
          <span className="text-[9px] text-slate-300">Press Enter to send</span>
        </div>
      </div>
    </aside>
  );
};
