import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import PackDossierDrawer from './components/PackDossierDrawer';
import ExecutiveOverviewPage from './pages/ExecutiveOverviewPage';
import ProductExperiencePage from './pages/ProductExperiencePage';
import FleetTelemetryPage from './pages/FleetTelemetryPage';
import UnitEconomicsPage from './pages/UnitEconomicsPage';
import ReverseLogisticsPage from './pages/ReverseLogisticsPage';
import PassportSamplePage from './pages/PassportSamplePage';
import { BATTERY_FLEET, getFleetSummary } from './data/batteryFleetData';
import { getPassportIdFromLocation } from './utils/batteryPassport';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedHub, setSelectedHub] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPackId, setSelectedPackId] = useState(null);
  const [fleetData, setFleetData] = useState(BATTERY_FLEET);
  const [passportPackId, setPassportPackId] = useState(() =>
    typeof window !== 'undefined'
      ? getPassportIdFromLocation(window.location.search, window.location.hash)
      : null
  );

  useEffect(() => {
    const syncPassportFromUrl = () => {
      setPassportPackId(getPassportIdFromLocation(window.location.search, window.location.hash));
    };
    window.addEventListener('popstate', syncPassportFromUrl);
    window.addEventListener('hashchange', syncPassportFromUrl);
    return () => {
      window.removeEventListener('popstate', syncPassportFromUrl);
      window.removeEventListener('hashchange', syncPassportFromUrl);
    };
  }, []);

  // Background Live IoT Telemetry Simulation (Always Active)
  useEffect(() => {
    const interval = setInterval(() => {
      setFleetData(prev => prev.map((pack, idx) => {
        // Micro-fluctuation in temperature (±0.2°C) staying within realistic 28-44°C bounds
        const tempDelta = ((idx % 3 === 0 ? 0.2 : -0.1) * (Math.random() > 0.5 ? 1 : -1));
        const newTemp = Number(Math.min(44, Math.max(28, pack.temp + tempDelta)).toFixed(1));
        
        // Dynamic ping update
        const pings = ['just now', '1s ago', '2s ago', '3s ago'];
        const newPing = pings[Math.floor(Math.random() * pings.length)];

        return {
          ...pack,
          temp: newTemp,
          lastPingTime: newPing
        };
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleTogglePaygLock = (packId) => {
    const baselinePack = BATTERY_FLEET.find(b => b.id === packId);
    setFleetData(prev => prev.map(pack => {
      if (pack.id !== packId) return pack;
      const nextLocked = !pack.paygLocked;
      return {
        ...pack,
        paygLocked: nextLocked,
        currentDraw: nextLocked ? 0 : (baselinePack?.currentDraw ?? pack.currentDraw),
      };
    }));
  };

  const handleTopUpToken = (packId, days = 7) => {
    const baselinePack = BATTERY_FLEET.find(b => b.id === packId);
    setFleetData(prev => prev.map(pack => {
      if (pack.id !== packId) return pack;
      return {
        ...pack,
        tokenDaysRemaining: pack.tokenDaysRemaining + days,
        paygLocked: false,
        currentDraw: baselinePack?.currentDraw ?? pack.currentDraw,
      };
    }));
  };

  // Filtered dataset for overview & cards with multi-dimensional slicing on live fleetData
  const summary = getFleetSummary(selectedHub, selectedStatus, searchQuery, fleetData);
  const totalInHub = selectedHub === 'all'
    ? fleetData.length
    : fleetData.filter(p => p.hubId === selectedHub).length;
  const selectedPack = fleetData.find(p => p.id === selectedPackId) || null;

  const handleSelectPassportPack = (packId) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', `?passport=${encodeURIComponent(packId)}`);
    }
    setPassportPackId(packId);
  };

  const handleExitPassport = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', window.location.pathname);
    }
    setPassportPackId(null);
  };

  if (passportPackId) {
    return (
      <PassportSamplePage
        packId={passportPackId}
        fleet={fleetData}
        onSelectPackId={handleSelectPassportPack}
        onExitPassport={handleExitPassport}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F6F9] flex flex-col lg:flex-row text-slate-800">
      
      {/* Sticky Left Navigation Rail (Desktop) & Drawer (Mobile) */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Analytical Viewport */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header with Search, Slicers, or Contextual Module Summary */}
        <Header 
          activeTab={activeTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedHub={selectedHub}
          setSelectedHub={setSelectedHub}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          filteredCount={summary.total}
          totalInHub={totalInHub}
        />

        {/* Dynamic Content View Container */}
        <main className="flex-1 p-5 md:p-6 xl:p-7 w-full">
          {activeTab === 'overview' && (
            <ExecutiveOverviewPage 
              summary={summary}
              onSelectPack={(pack) => setSelectedPackId(pack.id)}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'product' && (
            <ProductExperiencePage />
          )}

          {activeTab === 'telemetry' && (
            <FleetTelemetryPage 
              packs={fleetData}
              onSelectPack={(pack) => setSelectedPackId(pack.id)}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedHub={selectedHub}
              setSelectedHub={setSelectedHub}
              selectedStatus={selectedStatus}
              setSelectedStatus={setSelectedStatus}
            />
          )}

          {activeTab === 'economics' && (
            <UnitEconomicsPage />
          )}

          {activeTab === 'reverselogistics' && (
            <ReverseLogisticsPage />
          )}
        </main>
      </div>

      {/* Slide-out Pack Dossier Drawer */}
      <PackDossierDrawer 
        pack={selectedPack} 
        onClose={() => setSelectedPackId(null)}
        onTogglePaygLock={handleTogglePaygLock}
        onTopUpToken={handleTopUpToken}
      />

    </div>
  );
}
