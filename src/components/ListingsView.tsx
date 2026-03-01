import React, { useState, useEffect } from 'react';
import { Search, Plus, Eye, MessageSquare, Building2, Home, MoreHorizontal, ChevronLeft, ChevronRight, Image as ImageIcon, FileWarning, CalendarClock } from 'lucide-react';
import { Property } from '../types';
import { motion } from 'motion/react';
import { supabase } from '../lib/supabase';

export const ListingsView: React.FC<{ onEdit?: (id: string) => void }> = ({ onEdit }) => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .order('id');

      if (error) throw error;
      if (data) setProperties(data);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">Property Listings</h2>
            <p className="text-slate-500 text-sm">Manage your NYC portfolio, update statuses, and track performance.</p>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 size-[18px]" />
              <input
                className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-[8px] text-[13px] text-slate-900 focus:ring-0 focus:border-slate-400 w-64 shadow-sm"
                placeholder="Search address..."
                type="text"
              />
            </div>
            <button
              onClick={() => onEdit?.('new')}
              className="pl-3 pr-4 py-2 bg-slate-900 text-white rounded-[8px] text-[13px] font-medium hover:bg-slate-800 flex items-center gap-2 shadow-sm transition-colors group">
              <Plus className="size-[18px] group-hover:scale-110 transition-transform" />
              Add New Listing
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1 border-b border-slate-200 mb-6">
          <button className="px-4 py-2 text-sm font-medium text-slate-900 border-b-2 border-slate-900">
            All Properties <span className="ml-1.5 text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-full">24</span>
          </button>
          <button className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-900 border-b-2 border-transparent hover:border-slate-200 transition-colors">
            Active <span className="ml-1.5 text-xs bg-green-50 text-green-700 px-1.5 py-0.5 rounded-full">18</span>
          </button>
          <button className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-900 border-b-2 border-transparent hover:border-slate-200 transition-colors">
            Drafts <span className="ml-1.5 text-xs bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded-full">4</span>
          </button>
          <button className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-900 border-b-2 border-transparent hover:border-slate-200 transition-colors">
            Off-Market <span className="ml-1.5 text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-full">2</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} onClick={() => onEdit?.(property.id)} />
          ))}

          <div
            onClick={() => onEdit?.('new')}
            className="bg-white border-dashed border-2 border-slate-200 rounded-[8px] hover:border-[#0bda50]/50 hover:bg-slate-50 items-center justify-center min-h-[300px] flex flex-col cursor-pointer group transition-all">
            <div className="flex flex-col items-center text-slate-400 group-hover:text-[#0bda50] transition-colors">
              <Plus className="size-[40px] mb-2" />
              <span className="text-sm font-semibold">Create New Listing</span>
              <span className="text-xs mt-1 text-slate-400 group-hover:text-[#0bda50]/70">From scratch or duplicate</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-4">
          <p className="text-xs text-slate-500">Showing <span className="font-medium text-slate-900">1-7</span> of <span className="font-medium text-slate-900">24</span> properties</p>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 border border-slate-200 rounded text-xs font-medium text-slate-500 bg-white hover:bg-slate-50 disabled:opacity-50" disabled>Previous</button>
            <button className="px-3 py-1.5 border border-slate-200 rounded text-xs font-medium text-slate-900 bg-white hover:bg-slate-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const PropertyCard: React.FC<{ property: Property; onClick?: () => void }> = ({ property, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={onClick}
      className="bg-white border border-slate-200 rounded-[8px] transition-all duration-200 hover:shadow-lg hover:shadow-slate-200/50 hover:border-slate-300 group cursor-pointer flex flex-col h-full"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[7px]">
        <img
          alt={property.address}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${property.status === 'off-market' ? 'grayscale' : property.status === 'draft' ? 'grayscale-[20%]' : ''}`}
          src={property.image}
        />
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wide shadow-sm backdrop-blur-md ${property.status === 'live' ? 'bg-green-50/90 text-green-700 border-green-200' :
            property.status === 'draft' ? 'bg-amber-50/90 text-amber-700 border-amber-200' :
              'bg-slate-100/90 text-slate-600 border-slate-200'
            }`}>
            {property.status}
          </span>
        </div>
        {property.status === 'live' && (
          <div className="absolute top-3 right-3 flex gap-1">
            <div className="size-6 bg-white/90 backdrop-blur rounded flex items-center justify-center shadow-sm text-[#00AB66]" title="StreetEasy Active">
              <Building2 className="size-[14px]" />
            </div>
            <div className="size-6 bg-white/90 backdrop-blur rounded flex items-center justify-center shadow-sm text-[#006AFF]" title="Zillow Active">
              <Home className="size-[14px]" />
            </div>
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-semibold text-slate-900 text-sm">{property.address}</h3>
            <p className="text-xs text-slate-500 mt-0.5">Unit {property.unit} • {property.neighborhood}</p>
          </div>
          <p className="font-semibold text-slate-900 text-sm">${property.rent.toLocaleString()}</p>
        </div>

        <div className="mt-auto pt-4 border-t border-dashed border-slate-200 flex items-center justify-between">
          {property.status === 'live' ? (
            <>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Eye className="size-[14px]" />
                  <span className="font-medium text-slate-900">{property.views}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <MessageSquare className="size-[14px]" />
                  <span className="font-medium text-slate-900">{property.inquiries}</span>
                </div>
              </div>
              <div className="text-[10px] font-semibold text-[#0bda50] bg-[#0bda50]/10 px-2 py-1 rounded">
                {property.qualified} Qualified
              </div>
            </>
          ) : property.status === 'draft' ? (
            <div className="flex items-center gap-1.5 text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded w-full justify-center">
              <FileWarning className="size-[14px]" />
              <span className="font-medium">Missing Description</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <CalendarClock className="size-[14px]" />
              <span>Lease ends Aug 2025</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
