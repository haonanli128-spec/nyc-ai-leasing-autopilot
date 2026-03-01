import React, { useState, useEffect } from 'react';
import { MoreHorizontal, Paperclip, RefreshCw, CheckCircle2, Loader2, FileText, PenTool } from 'lucide-react';
import { Lead } from '../types';
import { motion } from 'motion/react';
import { supabase } from '../lib/supabase';

export const PipelineView: React.FC<{ onLeadClick?: (lead: Lead) => void }> = ({ onLeadClick }) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('id');

      if (error) throw error;
      if (data) setLeads(data);
    } catch (error) {
      console.error('Error fetching leads:', error);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { id: 'new', label: 'New', count: 12 },
    { id: 'vetting', label: 'AI Vetting', count: 5 },
    { id: 'review', label: 'Review & Docs', count: 2 },
    { id: 'active', label: 'Active Tenancy', count: 18 },
  ];

  return (
    <div className="flex-1 overflow-x-auto overflow-y-hidden bg-[#F9FAFB] p-6">
      <div className="flex h-full gap-4 min-w-max">
        {columns.map((col) => (
          <div key={col.id} className="flex flex-col gap-3 w-[280px] shrink-0">
            <div className="flex items-center justify-between mb-1 px-1">
              <div className="flex items-center gap-2">
                <span className="text-[12px] font-bold text-slate-900">{col.label}</span>
                <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full">{col.count}</span>
              </div>
              <MoreHorizontal className="text-slate-300 size-4 cursor-pointer hover:text-slate-500 transition-colors" />
            </div>

            <div className="flex flex-col gap-3 overflow-y-auto pb-4">
              {leads.filter(l => l.status === col.id).map((lead) => (
                lead.status === 'active' ? (
                  <ActiveTenantCard key={lead.id} lead={lead} />
                ) : (
                  <LeadCard key={lead.id} lead={lead} onClick={() => onLeadClick?.(lead)} />
                )
              ))}

              {col.id === 'review' && (
                <div
                  onClick={() => onLeadClick?.({ id: 'jennifer', name: 'Jennifer W.', source: 'streeteasy', time: 'Ready', message: '', status: 'review' })}
                  className="bg-white border border-slate-200 rounded-[8px] overflow-hidden border-orange-200/50 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="bg-orange-50/50 p-3 border-b border-orange-100/50">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <div
                          className="size-6 rounded-full bg-cover bg-center border border-slate-200"
                          style={{ backgroundImage: 'url("https://picsum.photos/seed/jennifer/100/100")' }}
                        />
                        <div>
                          <h4 className="font-semibold text-[13px] text-slate-900 leading-tight">Jennifer W.</h4>
                          <p className="text-[10px] text-orange-600 font-medium">Ready for Lease</p>
                        </div>
                      </div>
                      <span className="bg-white text-slate-500 text-[9px] font-bold px-1.5 py-0.5 rounded border border-slate-200">SE</span>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Compliance Checklist</p>
                    <div className="space-y-1 mb-4">
                      {['Lead Paint Disclosure', 'Bed Bug History Form', 'Fair Housing Notice'].map((item) => (
                        <div key={item} className="flex items-center gap-2 text-[11px] text-slate-600">
                          <CheckCircle2 className="size-[14px] text-green-500" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full py-1.5 bg-slate-900 text-white text-[11px] font-semibold rounded-[6px] hover:bg-slate-800 transition-colors shadow-sm flex items-center justify-center gap-1.5">
                      <FileText className="size-[14px]" /> Generate Lease
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const LeadCard: React.FC<{ lead: Lead; onClick?: () => void }> = ({ lead, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onClick}
      className={`bg-white border border-slate-200 rounded-[8px] p-3 cursor-pointer group transition-all duration-200 hover:shadow-lg hover:shadow-slate-200/50 hover:border-slate-300 ${lead.aiStatus === 'AI Active' ? 'ring-1 ring-purple-100 shadow-sm' : ''}`}
    >
      <div className="flex justify-between items-start mb-2">
        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wide ${lead.source === 'streeteasy' ? 'bg-[#00AB66]/10 text-[#00AB66] border-[#00AB66]/20' :
            lead.source === 'zillow' ? 'bg-[#006AFF]/10 text-[#006AFF] border-[#006AFF]/20' :
              'bg-slate-100 text-slate-500 border-slate-200'
          }`}>
          {lead.source}
        </span>
        <span className="text-[10px] text-slate-500">{lead.time}</span>
      </div>

      <div className="flex justify-between items-center mb-1">
        <h4 className="font-semibold text-[13px] text-slate-900 group-hover:text-blue-600 transition-colors">{lead.name}</h4>
        {lead.aiStatus === 'AI Active' && (
          <div className="flex items-center gap-1.5 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-100">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></div>
            <span className="text-[9px] text-purple-600 font-bold uppercase tracking-wide">AI Active</span>
          </div>
        )}
      </div>

      {lead.message && (
        <p className="text-[11px] text-slate-500 mb-3 line-clamp-2 leading-relaxed">{lead.message}</p>
      )}

      {lead.checks && (
        <div className="space-y-1.5 mb-3">
          <div className="flex items-center justify-between text-[11px] p-1.5 rounded bg-green-50 border border-green-100/50">
            <span className="text-green-800 font-medium flex items-center gap-1.5"><CheckCircle2 className="size-[14px]" /> Identity</span>
            <span className="text-green-600 font-bold">Checked</span>
          </div>
          <div className="flex items-center justify-between text-[11px] p-1.5 rounded bg-green-50 border border-green-100/50">
            <span className="text-green-800 font-medium flex items-center gap-1.5"><CheckCircle2 className="size-[14px]" /> Income</span>
            <span className="text-green-600 font-bold">Verified</span>
          </div>
          <div className="flex items-center justify-between text-[11px] p-1.5 rounded bg-blue-50 border border-blue-100/50">
            <span className="text-blue-800 font-medium flex items-center gap-1.5"><Loader2 className="size-[14px] animate-spin" /> Credit</span>
            <span className="text-blue-600 font-bold">Reviewing</span>
          </div>
        </div>
      )}

      {lead.progress !== undefined && (
        <div className="mb-2">
          <div className="w-full bg-slate-100 rounded-full h-1.5 mb-2">
            <div className="bg-purple-400 h-1.5 rounded-full" style={{ width: `${lead.progress}%` }}></div>
          </div>
        </div>
      )}

      {lead.aiStatus && lead.aiStatus !== 'AI Active' && (
        <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-400 bg-slate-50 p-1.5 rounded border border-slate-100">
          <RefreshCw className="size-[14px] animate-spin" /> {lead.aiStatus}
        </div>
      )}

      <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-50">
        <div className="flex items-center gap-1">
          <Paperclip className="size-[14px] text-slate-300" />
          <span className="text-[10px] text-slate-400">Application.pdf</span>
        </div>
      </div>
    </motion.div>
  );
};

const ActiveTenantCard: React.FC<{ lead: Lead }> = ({ lead }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-slate-200 rounded-[8px] p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
    >
      <h4 className="font-bold text-[15px] text-slate-900 mb-3">{lead.name}</h4>

      {lead.tenancyStatus && (
        <div className="flex gap-2 mb-4">
          <div className="flex-1 bg-slate-50 rounded-lg p-2 border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Status</p>
            <p className="text-[13px] font-bold text-green-600">{lead.tenancyStatus}</p>
          </div>
          <div className="bg-slate-50 rounded-lg p-2 border border-slate-100 min-w-[60px]">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Rent</p>
            <p className="text-[13px] font-bold text-slate-900">{lead.rentStatus}</p>
          </div>
        </div>
      )}

      {lead.leaseEnd && (
        <div className="pt-3 border-t border-slate-100">
          <p className="text-[12px] text-slate-500">
            Lease Ends: <span className="font-bold text-slate-700">{lead.leaseEnd}</span>
          </p>
        </div>
      )}

      {lead.ticket && (
        <div className="bg-amber-50 border border-amber-100 rounded-md p-2 mt-1">
          <p className="text-[12px] text-amber-800 font-medium">{lead.ticket}</p>
        </div>
      )}
    </motion.div>
  );
};
