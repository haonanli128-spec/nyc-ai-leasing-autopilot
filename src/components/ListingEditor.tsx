import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { supabase } from '../lib/supabase';
import { Property } from '../types';

import {
  ArrowLeft as ArrowLeftIcon,
  Eye,
  Save as SaveIcon,
  Info as InfoIcon,
  FileText,
  Image as ImageIcon,
  Gavel as GavelIcon,
  Share2,
  PlusCircle,
  Edit2,
  Trash2,
  Sparkles,
  Building2,
  Home as HomeIcon,
  Plus,
  Loader2
} from 'lucide-react';

export interface ListingEditorProps {
  propertyId: string;
  onBack: () => void;
  onSaved: () => void;
}

export const ListingEditor: React.FC<ListingEditorProps> = ({ propertyId, onBack, onSaved }) => {
  const [formData, setFormData] = useState<Partial<Property>>({
    address: '',
    unit: '',
    rent: 0,
    neighborhood: '',
    status: 'draft',
    image: `https://picsum.photos/seed/${Math.floor(Math.random() * 1000)}/400/300`,
    views: '0',
    inquiries: 0,
    qualified: 0
  });
  const [loading, setLoading] = useState(propertyId !== 'new');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (propertyId !== 'new') {
      fetchProperty();
    }
  }, [propertyId]);

  const fetchProperty = async () => {
    try {
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('id', propertyId)
        .single();
      if (error) throw error;
      if (data) setFormData(data);
    } catch (error) {
      console.error('Error fetching property:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.address) {
      alert("Property Address is required!");
      return;
    }

    setSaving(true);
    try {
      // 保证必需字段的默认值
      const payload: any = {
        ...formData,
        address: formData.address || 'Unknown Address',
        neighborhood: formData.neighborhood || 'Unknown',
        unit: formData.unit || '-',
        rent: formData.rent || 0,
      };

      if (propertyId === 'new') {
        payload.id = Math.random().toString(36).substring(2, 9);
        const { error } = await supabase.from('properties').insert([payload]);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('properties').update(payload).eq('id', propertyId);
        if (error) throw error;
      }
      onSaved();
    } catch (error) {
      console.error('Error saving property:', error);
      alert('Failed to save property. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#F9FAFB]">
        <Loader2 className="size-8 animate-spin text-slate-400" />
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-[#F9FAFB]">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <ArrowLeftIcon onClick={onBack} className="text-slate-500 size-5 cursor-pointer hover:text-slate-900 transition-colors" />
              <input
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
                className="text-xl font-bold text-slate-900 tracking-tight bg-transparent border-b border-transparent hover:border-slate-300 focus:border-slate-500 focus:outline-none w-1/2 p-0 placeholder:text-slate-300"
                placeholder="Enter Property Address..."
              />
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide
                ${formData.status === 'live' ? 'bg-green-100 text-green-700 border border-green-200' :
                  formData.status === 'draft' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
                    'bg-slate-200 text-slate-700 border border-slate-300'}`}>
                {formData.status}
              </span>
            </div>
            <p className="text-slate-500 text-sm ml-7">Manage property details, media, and vetting rules.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-[8px] text-[13px] font-medium text-slate-900 hover:bg-slate-50 flex items-center gap-1.5 transition-colors">
              <Eye className="size-[16px]" /> Preview
            </button>
            <button disabled={saving} onClick={handleSave} className="px-4 py-2 bg-slate-900 text-white rounded-[8px] text-[13px] font-medium hover:bg-slate-800 flex items-center gap-1.5 shadow-sm transition-colors disabled:opacity-50">
              {saving ? <Loader2 className="size-[16px] animate-spin" /> : <SaveIcon className="size-[16px]" />}
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 space-y-6">
            {/* Basic Details */}
            <div className="bg-white border border-slate-200 rounded-[8px] p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <InfoIcon className="text-slate-400 size-[18px]" />
                Basic Details
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-900 mb-1.5 uppercase tracking-wide">Neighborhood</label>
                  <input value={formData.neighborhood} onChange={e => setFormData({ ...formData, neighborhood: e.target.value })} className="w-full rounded-[6px] border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:ring-0 py-2 px-3" placeholder="e.g. Clinton Hill" type="text" />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-900 mb-1.5 uppercase tracking-wide">Unit Number</label>
                  <input value={formData.unit} onChange={e => setFormData({ ...formData, unit: e.target.value })} className="w-full rounded-[6px] border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:ring-0 py-2 px-3" placeholder="e.g. 4B" type="text" />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-900 mb-1.5 uppercase tracking-wide">Monthly Rent</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                    <input value={formData.rent} onChange={e => setFormData({ ...formData, rent: Number(e.target.value) || 0 })} className="w-full rounded-[6px] border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:ring-0 py-2 px-3 pl-7" placeholder="0" type="number" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-900 mb-1.5 uppercase tracking-wide">Status</label>
                  <select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value as any })} className="w-full rounded-[6px] border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:ring-0 py-2.5 px-3">
                    <option value="draft">Draft</option>
                    <option value="live">Live</option>
                    <option value="off-market">Off-Market</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white border border-slate-200 rounded-[8px] p-5 relative overflow-hidden group shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                  <FileText className="text-slate-400 size-[18px]" />
                  Description
                </h3>
                <button className="text-xs font-semibold text-purple-600 bg-purple-50 hover:bg-purple-100 border border-purple-200 px-2.5 py-1 rounded flex items-center gap-1.5 transition-colors">
                  <Sparkles className="size-[14px]" />
                  AI Rewrite
                </button>
              </div>
              <textarea
                className="w-full rounded-[6px] border-slate-200 bg-slate-50 text-sm text-slate-900 p-3 min-h-[140px] focus:bg-white focus:border-slate-400 focus:ring-0 transition-colors"
                placeholder="Describe the property..."
                defaultValue="Stunning 2-bedroom apartment in the heart of Clinton Hill. Features include high ceilings, hardwood floors, and exposed brick. The kitchen is equipped with stainless steel appliances. Large windows allow for plenty of natural light. Building amenities include laundry in basement and a shared roof deck."
              />
              <div className="absolute bottom-3 right-3 text-[10px] text-slate-400 bg-white/80 px-1.5 rounded">245 chars</div>
            </div>

            {/* Room Gallery */}
            <div className="bg-white border border-slate-200 rounded-[8px] p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <ImageIcon className="text-slate-400 size-[18px]" />
                Room Gallery
              </h3>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { label: 'Living Room', seed: 'living' },
                  { label: 'Master Bedroom', seed: 'bedroom' },
                  { label: 'Kitchen', seed: 'kitchen' },
                  { label: 'Bathroom', seed: 'bathroom' },
                ].map((room) => (
                  <div key={room.label} className="relative group cursor-pointer aspect-[4/3]">
                    <img
                      alt={room.label}
                      className="w-full h-full object-cover rounded-[8px] border border-slate-200"
                      src={`https://picsum.photos/seed/${room.seed}/400/300`}
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-[8px] flex items-center justify-center gap-2">
                      <button className="bg-white/90 p-1.5 rounded-md hover:bg-white text-slate-900"><Edit2 className="size-[16px]" /></button>
                      <button className="bg-white/90 p-1.5 rounded-md hover:bg-red-50 text-red-600"><Trash2 className="size-[16px]" /></button>
                    </div>
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 text-white text-[10px] font-medium rounded backdrop-blur-sm">{room.label}</div>
                  </div>
                ))}
                <div className="aspect-[4/3] rounded-[8px] border border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 hover:border-[#0bda50] hover:text-[#0bda50] hover:bg-[#0bda50]/5 transition-all cursor-pointer">
                  <PlusCircle className="size-[28px] mb-1" />
                  <span className="text-[12px] font-medium">Add more rooms</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-6">
            {/* Vetting Rules */}
            <div className="bg-white border border-slate-200 rounded-[8px] p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <GavelIcon className="text-slate-400 size-[18px]" />
                Vetting Rules
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-[11px] font-semibold text-slate-900 uppercase tracking-wide">Min. Credit Score</label>
                    <span className="text-[11px] font-bold text-[#0bda50] bg-[#0bda50]/10 px-1.5 rounded">Strict</span>
                  </div>
                  <div className="relative">
                    <input className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900" max="850" min="600" type="range" defaultValue="700" />
                    <div className="flex justify-between mt-1 text-[10px] text-slate-400 font-medium">
                      <span>600</span>
                      <span className="text-slate-900 font-bold">700+</span>
                      <span>850</span>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-900 mb-1.5 uppercase tracking-wide">Income Requirement</label>
                  <div className="flex items-center gap-2">
                    <input className="w-20 text-center rounded-[6px] border-slate-200 bg-white text-sm text-slate-900 py-2 px-3" type="number" defaultValue="40" />
                    <span className="text-sm text-slate-500 font-medium">x Monthly Rent</span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2 border-t border-dashed border-slate-200">
                  <div>
                    <label className="text-sm font-medium text-slate-900 block">Pets Allowed</label>
                    <p className="text-[10px] text-slate-500">Cats & small dogs</p>
                  </div>
                  <div className="relative inline-flex h-5 w-9 items-center rounded-full bg-[#0bda50] cursor-pointer">
                    <span className="inline-block h-3.5 w-3.5 transform rounded-full bg-white transition translate-x-4"></span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2 border-t border-dashed border-slate-200">
                  <div>
                    <label className="text-sm font-medium text-slate-900 block">Guarantors</label>
                    <p className="text-[10px] text-slate-500">Accept personal guarantors</p>
                  </div>
                  <div className="relative inline-flex h-5 w-9 items-center rounded-full bg-[#0bda50] cursor-pointer">
                    <span className="inline-block h-3.5 w-3.5 transform rounded-full bg-white transition translate-x-4"></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Syndication */}
            <div className="bg-white border border-slate-200 rounded-[8px] p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Share2 className="text-slate-400 size-[18px]" />
                Syndication
              </h3>
              <div className="space-y-3">
                {[
                  { name: 'StreetEasy', icon: Building2, color: 'text-[#00AB66]', bg: 'bg-[#00AB66]/10', active: true },
                  { name: 'Zillow', icon: HomeIcon, color: 'text-[#006AFF]', bg: 'bg-[#006AFF]/10', active: true },
                  { name: 'Craigslist', label: 'CL', color: 'text-[#710087]', bg: 'bg-[#710087]/10', active: false },
                ].map((channel) => (
                  <div key={channel.name} className="flex items-center justify-between p-2 rounded hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-colors">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-6 h-6 rounded flex items-center justify-center ${channel.bg} ${channel.color}`}>
                        {channel.icon ? <channel.icon className="size-[16px]" /> : <span className="text-[10px] font-bold">{channel.label}</span>}
                      </div>
                      <span className="text-sm font-medium text-slate-900">{channel.name}</span>
                    </div>
                    <div className={`relative inline-flex h-5 w-9 items-center rounded-full cursor-pointer transition-colors ${channel.active ? 'bg-[#0bda50]' : 'bg-slate-200'}`}>
                      <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition ${channel.active ? 'translate-x-4' : 'translate-x-1'}`}></span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200">
                <button className="w-full py-2 border border-dashed border-slate-300 rounded text-[11px] font-medium text-slate-500 hover:text-slate-900 hover:border-slate-400 transition-colors flex items-center justify-center gap-1">
                  <Plus className="size-[14px]" /> Connect more channels
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
