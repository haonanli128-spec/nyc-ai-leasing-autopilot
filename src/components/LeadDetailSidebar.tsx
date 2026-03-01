import React from 'react';
import { 
  X, 
  Edit2, 
  Sparkles, 
  FileText, 
  CheckSquare, 
  PenTool,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';

export const LeadDetailSidebar: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <aside className="w-[360px] bg-white border-l border-slate-200 flex flex-col shrink-0 h-full">
      <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-white z-10">
        <div className="flex items-center gap-3">
          <div 
            className="size-8 rounded-full bg-slate-200 bg-cover bg-center border border-slate-300"
            style={{ backgroundImage: 'url("https://picsum.photos/seed/jennifer/100/100")' }}
          />
          <div>
            <h3 className="text-sm font-bold text-slate-900">Jennifer W.</h3>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
              <span className="text-slate-400">Application Approved</span>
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

      <div className="p-4 bg-slate-50/80 border-b border-slate-200">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="size-[16px] text-purple-600" />
          <span className="text-xs font-bold text-slate-900 uppercase tracking-wide">AI Qualification Notes</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-[8px] p-3 shadow-sm">
          <ul className="space-y-2">
            {[
              { text: 'Candidate has ', bold: '40x rent coverage', rest: ' based on verified income of $180k.' },
              { text: 'Credit score ', bold: '780', rest: ' is well above the building requirement (700).' },
              { text: 'No eviction history found in NY/NJ database.', bold: '', rest: '' },
            ].map((note, i) => (
              <li key={i} className="text-[11px] text-slate-500 flex items-start gap-2">
                <span className="text-green-500 text-[10px] mt-0.5">●</span>
                <span>{note.text}<strong className="text-slate-900">{note.bold}</strong>{note.rest}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-white flex flex-col">
        <div className="px-5 py-4 border-b border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Lease Generation</h4>
            <span className="text-[10px] font-medium text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">Draft v1.0</span>
          </div>
          
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 relative mb-4">
            <div className="absolute top-2 right-2 flex gap-1">
              <div className="size-2 rounded-full bg-red-400"></div>
              <div className="size-2 rounded-full bg-yellow-400"></div>
              <div className="size-2 rounded-full bg-green-400"></div>
            </div>
            <div className="flex items-center gap-2 mb-3 border-b border-slate-200 pb-2">
              <FileText className="size-[16px] text-slate-400" />
              <span className="text-xs font-semibold text-slate-900">NYC Residential Lease Agreement</span>
            </div>
            <div className="space-y-3 font-mono text-[10px] text-slate-600 leading-relaxed bg-white p-3 rounded border border-slate-100 shadow-sm">
              <p>1. <span className="font-bold text-slate-900">THE PREMISES</span>. The Landlord agrees to lease to the Tenant the apartment located at Unit 2A...</p>
              <p>2. <span className="font-bold text-slate-900">TERM</span>. The Term shall commence on <span className="bg-purple-100 text-purple-700 px-1 rounded font-bold">July 1, 2024</span> and end on June 30, 2025.</p>
              <p>3. <span className="font-bold text-slate-900">RENT</span>. The Tenant agrees to pay <span className="bg-green-100 text-green-700 px-1 rounded font-bold">$3,200.00</span> per month.</p>
              <p>4. <span className="font-bold text-slate-900">SECURITY</span>. A security deposit of <span className="bg-green-100 text-green-700 px-1 rounded font-bold">$3,200.00</span> is due upon signing.</p>
              <div className="h-8 bg-slate-50 rounded border-t border-slate-100 flex items-center justify-center text-slate-400 text-[9px] italic">
                [... 14 pages omitted ...]
              </div>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <h5 className="text-[11px] font-bold text-slate-900">Compliance Checklist</h5>
              <span className="text-[10px] text-green-600 bg-green-50 px-1.5 py-0.5 rounded font-medium">3/3 Ready</span>
            </div>
            <div className="space-y-1.5">
              {['Lead Paint Disclosure', 'Bed Bug History Form', 'Fair Housing Notice'].map((item) => (
                <label key={item} className="flex items-center gap-2 p-2 rounded-md border border-slate-200 bg-white hover:border-slate-300 transition-colors cursor-pointer">
                  <CheckCircle2 className="size-4 text-green-500" />
                  <span className="text-[11px] font-medium text-slate-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-slate-200 bg-white mt-auto">
        <button className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-lg text-xs font-bold shadow-md transition-all">
          <PenTool className="size-[16px]" />
          Review & Send for Signature
        </button>
        <p className="text-[9px] text-center text-slate-400 mt-2">
          Lease will be sent via DocuSign to jennifer.w@email.com
        </p>
      </div>
    </aside>
  );
};
