import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import NotificationDrawer from './components/NotificationDrawer';
import LandingHero from './components/LandingHero';
import MetricsGrid from './components/MetricsGrid';
import GaugesSection from './components/GaugesSection';
import ApplianceGrid from './components/ApplianceGrid';
import RoomGrid from './components/RoomGrid';
import AnalyticsCharts from './components/AnalyticsCharts';
import ReportsPanel from './components/ReportsPanel';
import ESP32Status from './components/ESP32Status';
import ProfileSettings from './components/ProfileSettings';
import Footer from './components/Footer';
import Login from './components/Login';

function MainAppLayout() {
  const { activeTab, isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-[#0b0f19] text-slate-800 dark:text-slate-200 transition-colors duration-300 flex flex-col justify-between">
      {/* Navigation Header */}
      <Navbar />

      {/* Slide-out alarm drawer */}
      <NotificationDrawer />

      {/* Main Content Area */}
      <main className="flex-grow pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {activeTab === 'home' ? (
          <LandingHero />
        ) : (
          <div className="py-6 space-y-12">
            
            {/* Dashboard Aggregation View */}
            {activeTab === 'dashboard' && (
              <>
                {/* 1. Header description */}
                <div className="border-b border-slate-200/60 dark:border-slate-800 pb-5">
                  <h1 className="text-3xl font-outfit font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Smart Home Grid Telemetry
                  </h1>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Control active appliance relays and observe live current feeds streaming from local sensors.
                  </p>
                </div>

                {/* 2. Key Metrics Summary Row */}
                <MetricsGrid />

                {/* 3. Circular Gauges Panel */}
                <GaugesSection />

                {/* 4. Appliance Controller Grid */}
                <ApplianceGrid />

                {/* 5. Room allocation matrix */}
                <RoomGrid />

                {/* 6. Active charts */}
                <AnalyticsCharts />
              </>
            )}

            {/* Devices View */}
            {activeTab === 'devices' && <ESP32Status />}

            {/* Analytics View */}
            {activeTab === 'analytics' && <AnalyticsCharts />}

            {/* Reports View */}
            {activeTab === 'reports' && <ReportsPanel />}

            {/* Settings and Profiles */}
            {(activeTab === 'settings' || activeTab === 'profile') && <ProfileSettings />}
            
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppLayout />
    </AppProvider>
  );
}
