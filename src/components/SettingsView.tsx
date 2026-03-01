import React from 'react';
import { 
  Shield, 
  Bell, 
  Mail, 
  Phone, 
  Instagram, 
  MessageSquare, 
  Book, 
  CreditCard, 
  Diamond, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Handshake, 
  Gavel,
  Edit2,
  FileText
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Settings & Configuration</h2>
            <p className="text-slate-500 text-sm">Manage AI behavior, compliance, and account preferences.</p>
          </div>
          <button className="px-3 py-1.5 bg-slate-900 text-white rounded-[8px] text-[13px] font-medium hover:bg-slate-800 transition-colors">
            Save Changes
          </button>
        </div>

        {/* AI Persona */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="size-[18px] text-purple-600" />
              AI Persona
            </h3>
            <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full border border-blue-100 font-medium">Beta Feature</span>
          </div>
          <div className="bg-white border border-slate-200 rounded-[8px] p-5 shadow-sm">
            <p className="text-[13px] font-medium text-slate-900 mb-4">How should your AI sound?</p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <label className="relative cursor-pointer group">
                <input className="peer sr-only" name="ai-persona" type="radio" />
                <div className="p-4 border border-slate-200 rounded-[8px] hover:border-slate-300 transition-all bg-white h-full relative peer-checked:border-slate-900 peer-checked:ring-1 peer-checked:ring-slate-900 peer-checked:bg-slate-50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="size-8 rounded bg-slate-100 flex items-center justify-center text-slate-600">
                      <Gavel className="size-[20px]" />
                    </div>
                    <CheckCircle2 className="size-5 text-slate-900 opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <h4 className="text-[13px] font-bold text-slate-900 mb-1">Strict & Professional</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">Formal tone, strict adherence to standards, direct answers. Best for corporate portfolios.</p>
                </div>
              </label>
              <label className="relative cursor-pointer group">
                <input defaultChecked className="peer sr-only" name="ai-persona" type="radio" />
                <div className="p-4 border border-slate-200 rounded-[8px] hover:border-slate-300 transition-all bg-white h-full relative peer-checked:border-slate-900 peer-checked:ring-1 peer-checked:ring-slate-900 peer-checked:bg-slate-50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="size-8 rounded bg-emerald-50 flex items-center justify-center text-emerald-600">
                      <Handshake className="size-[20px]" />
                    </div>
                    <CheckCircle2 className="size-5 text-slate-900 opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <h4 className="text-[13px] font-bold text-slate-900 mb-1">Warm & Friendly</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">Casual, encouraging tone, uses emojis sparingly. Best for residential and smaller units.</p>
                </div>
              </label>
            </div>
            <div className="flex items-start gap-4 p-3 bg-slate-50 border border-slate-100 rounded-[8px]">
              <button className="shrink-0 px-3 py-1.5 bg-white border border-slate-200 shadow-sm rounded-[6px] text-[12px] font-semibold text-slate-900 hover:bg-slate-50 flex items-center gap-1.5 transition-colors">
                <Sparkles className="size-[14px] text-purple-600" />
                Test Drive
              </button>
              <div className="flex-1">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Preview Response</p>
                <p className="text-[13px] text-slate-900 italic">"Hi there! Thanks for your interest in 123 Clinton Ave. It's a fantastic spot with great light. I'd love to schedule a viewing for you—when are you free?"</p>
              </div>
            </div>
          </div>
        </section>

        {/* Compliance */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Shield className="size-[18px] text-slate-900" />
              Compliance Shield
            </h3>
          </div>
          <div className="bg-white border border-slate-200 rounded-[8px] overflow-hidden shadow-sm">
            <div className="p-5 border-b border-slate-200 bg-slate-50/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center size-8 rounded bg-blue-50 text-blue-600 border border-blue-100">
                    <Shield className="size-[18px]" />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-bold text-slate-900">Fair Housing Filter</h4>
                    <p className="text-[11px] text-slate-500">Automatically flags and blocks discriminatory language or requests.</p>
                  </div>
                </div>
                <div className="flex items-center gap-2" title="Platform Protected - Cannot be disabled">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Locked On</span>
                  <div className="relative inline-block w-9 h-5 align-middle select-none opacity-60 cursor-not-allowed">
                    <div className="block overflow-hidden h-5 rounded-full bg-blue-500"></div>
                    <div className="absolute block w-3.5 h-3.5 rounded-full bg-white top-[3px] right-[3px]"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5">
              <h4 className="text-[12px] font-bold text-slate-900 uppercase tracking-wider mb-3">Essential Documents</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-3 border border-slate-200 rounded-[8px] bg-white group hover:border-slate-300 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded bg-green-50 text-green-600 flex items-center justify-center">
                      <FileText className="size-[18px]" />
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold text-slate-900">Lead Paint Disclosure</p>
                      <p className="text-[10px] text-green-600 font-medium">Uploaded Jan 12, 2024</p>
                    </div>
                  </div>
                  <button className="text-slate-400 hover:text-slate-900">
                    <Edit2 className="size-[18px]" />
                  </button>
                </div>
                <div className="flex items-center justify-between p-3 border border-dashed border-red-200 rounded-[8px] bg-red-50/10 group hover:border-red-300 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded bg-red-50 text-red-600 flex items-center justify-center">
                      <AlertTriangle className="size-[18px]" />
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold text-slate-900">Bed Bug History</p>
                      <p className="text-[10px] text-red-600 font-medium">Missing Document</p>
                    </div>
                  </div>
                  <button className="px-2 py-1 bg-white border border-slate-200 shadow-sm rounded text-[10px] font-medium text-slate-900 hover:bg-slate-50">
                    Upload
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section>
          <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Phone className="size-[18px]" />
            Contact & Social
          </h3>
          <div className="bg-white border border-slate-200 rounded-[8px] p-5 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'Contact Email', icon: Mail, value: 'user@nyclandlordpro.com' },
                { label: 'Phone Number', icon: Phone, value: '+1 (212) 555-0199' },
                { label: 'Instagram', icon: Instagram, value: '@nyclandlord' },
                { label: 'WeChat ID', icon: MessageSquare, value: 'wxid_nyclp' },
                { label: 'Xiaohongshu (ID)', icon: Book, value: 'RED_123456' },
              ].map((field) => (
                <div key={field.label} className="relative">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">{field.label}</label>
                  <div className="relative">
                    <field.icon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-[16px] pointer-events-none" />
                    <input 
                      className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-[6px] text-[13px] text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-all shadow-sm" 
                      defaultValue={field.value}
                      type="text" 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subscription */}
        <section>
          <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
            <CreditCard className="size-[18px]" />
            Subscription
          </h3>
          <div className="bg-white border border-slate-200 rounded-[8px] p-5 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <div className="size-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-900 border border-slate-200">
                <Diamond className="size-[20px]" />
              </div>
              <div>
                <h4 className="text-[14px] font-bold text-slate-900">Landlord Pro</h4>
                <p className="text-[12px] text-slate-500">{"$29/month • Next billing date: July 1, 2024"}</p>
              </div>
            </div>
            <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-[6px] text-[12px] font-medium text-slate-900 hover:bg-slate-50 transition-colors">
              Manage Billing
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
