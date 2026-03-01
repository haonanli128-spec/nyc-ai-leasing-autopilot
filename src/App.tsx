import React, { useState } from 'react';
import { Sidebar, TopBar } from './components/Layout';
import { DashboardView } from './components/DashboardView';
import { PipelineView } from './components/PipelineView';
import { ListingsView } from './components/ListingsView';
import { ListingEditor } from './components/ListingEditor';
import { CalendarView } from './components/CalendarView';
import { SettingsView } from './components/SettingsView';
import { LeadDetailSidebar } from './components/LeadDetailSidebar';
import { ChatSidebar } from './components/ChatSidebar';
import { ViewType, Lead } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('pipeline');
  const [showDetail, setShowDetail] = useState(true);
  const [selectedLead, setSelectedLead] = useState<Lead | null>({
    id: 'jennifer',
    name: 'Jennifer W.',
    source: 'streeteasy',
    time: 'Ready',
    message: '',
    status: 'review'
  });
  const [editingPropertyId, setEditingPropertyId] = useState<string | null>(null);

  const renderView = () => {
    if (activeView === 'listings' && editingPropertyId) {
      return <ListingEditor
        propertyId={editingPropertyId}
        onBack={() => setEditingPropertyId(null)}
        onSaved={() => setEditingPropertyId(null)}
      />;
    }

    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'pipeline':
        return <PipelineView onLeadClick={(lead) => {
          setSelectedLead(lead);
          setShowDetail(true);
        }} />;
      case 'calendar':
        return <CalendarView />;
      case 'listings':
        return <ListingsView onEdit={(id) => setEditingPropertyId(id)} />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  const handleViewChange = (view: ViewType) => {
    setActiveView(view);
    setEditingPropertyId(null);
  };

  const handleProfileClick = () => {
    setActiveView('settings');
    setEditingPropertyId(null);
  };

  const getTitle = () => {
    switch (activeView) {
      case 'dashboard': return 'The Control Tower';
      case 'pipeline': return 'Leasing Pipeline';
      case 'calendar': return 'October 2024';
      case 'listings': return 'Property Listings';
      case 'settings': return 'Settings & Configuration';
      default: return 'Control Tower';
    }
  };

  const getContext = () => {
    if (activeView === 'pipeline' || activeView === 'listings') {
      return '123 Clinton Ave';
    }
    return undefined;
  };

  const getAiStatus = () => {
    if (activeView === 'pipeline') return 'AI Active';
    if (activeView === 'dashboard') return 'AI Engine Online';
    return undefined;
  };

  const renderSidebar = () => {
    if (!selectedLead) return null;

    // If status is 'new' or 'vetting', show ChatSidebar
    if (selectedLead.status === 'new' || selectedLead.status === 'vetting') {
      return <ChatSidebar lead={selectedLead} onClose={() => setShowDetail(false)} />;
    }

    // Otherwise show LeadDetailSidebar
    return <LeadDetailSidebar onClose={() => setShowDetail(false)} />;
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white font-sans">
      <Sidebar
        activeView={activeView}
        onViewChange={handleViewChange}
        onProfileClick={handleProfileClick}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar
          title={getTitle()}
          context={getContext()}
          aiStatus={getAiStatus()}
        />

        <main className="flex-1 flex overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex overflow-hidden"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>

          {activeView === 'pipeline' && showDetail && (
            <motion.div
              initial={{ opacity: 0, x: 360 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 360 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {renderSidebar()}
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
}
