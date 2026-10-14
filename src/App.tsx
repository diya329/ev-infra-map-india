import React, { useState } from 'react';
import { EVStation, CitizenFeedback } from './types';
import { INITIAL_EV_STATIONS } from './data/evStations';
import { VAHAN_YEARLY_CATEGORY_SUMMARY } from './data/vahanData';
import { Header } from './components/Header';
import { Navigation, ActiveTab } from './components/Navigation';
import { NationalDashboard } from './components/NationalDashboard';
import { InteractiveMap } from './components/InteractiveMap';
import { VahanAnalytics } from './components/VahanAnalytics';
import { StationDirectory } from './components/StationDirectory';
import { GapAnalysisView } from './components/GapAnalysisView';
import { RecommendationView } from './components/RecommendationView';
import { ForecastingView } from './components/ForecastingView';
import { BudgetCalculatorView } from './components/BudgetCalculatorView';
import { IoTSafetyView } from './components/IoTSafetyView';
import { CitizenFeedbackView } from './components/CitizenFeedbackModal';
import { DataSourceManager } from './components/DataSourceManager';
import { Footer } from './components/Footer';

const INITIAL_CITIZEN_REPORTS: CitizenFeedback[] = [
  {
    id: 'rep-001',
    timestamp: '2026-10-12T14:20:00Z',
    reportType: 'MISSING_STATION',
    stationName: 'HPCL Auto Care EV Fast Hub',
    state: 'Maharashtra',
    city: 'Pune',
    latitude: 18.5204,
    longitude: 73.8567,
    operator: 'HPCL / ChargeZone',
    connectorTypeReported: 'CCS-2',
    description: 'Newly installed 60kW dual CCS-2 fast charger active at HPCL petrol pump near Shivajinagar ST Stand.',
    status: 'VERIFIED',
    moderationNotes: 'GPS coordinates verified via satellite imagery and operator feed.'
  },
  {
    id: 'rep-002',
    timestamp: '2026-10-13T09:15:00Z',
    reportType: 'INCORRECT_COORDINATES',
    stationName: 'BESCOM Fast Charging Hub',
    state: 'Karnataka',
    city: 'Bengaluru',
    latitude: 12.9754,
    longitude: 77.5878,
    operator: 'BESCOM',
    connectorTypeReported: 'CCS-2',
    description: 'Pin was showing 150m west inside commercial building instead of KPTCL entrance gate parking.',
    status: 'PENDING_REVIEW',
    moderationNotes: 'Assigned to Bengaluru municipal field team for verification.'
  }
];

export default function App() {
  const [stations, setStations] = useState<EVStation[]>(INITIAL_EV_STATIONS);
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [selectedStationId, setSelectedStationId] = useState<string | undefined>(undefined);
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(0);
  const [isHighContrast, setIsHighContrast] = useState<boolean>(false);
  const [citizenReports, setCitizenReports] = useState<CitizenFeedback[]>(INITIAL_CITIZEN_REPORTS);

  const totalEvsNational = VAHAN_YEARLY_CATEGORY_SUMMARY.reduce((acc, curr) => acc + curr.totalEv, 0);

  // Ingest newly fetched stations from Overpass or CSV import
  const handleAddStations = (newStations: EVStation[]) => {
    setStations(prev => {
      // Deduplicate by sourceRecordId and close proximity (<= 15 meters)
      const existingIds = new Set(prev.map(s => s.sourceRecordId));
      const filteredNew = newStations.filter(ns => {
        if (existingIds.has(ns.sourceRecordId)) return false;
        // Check coordinate duplication (within ~0.0001 deg ~11 meters)
        const isDuplicateLocation = prev.some(
          ex => Math.abs(ex.latitude - ns.latitude) < 0.0002 && Math.abs(ex.longitude - ns.longitude) < 0.0002
        );
        return !isDuplicateLocation;
      });
      return [...prev, ...filteredNew];
    });
  };

  const handleSelectStationFromMap = (station: EVStation | null) => {
    setSelectedStationId(station ? station.id : undefined);
  };

  const handleViewStationOnMap = (station: EVStation) => {
    setSelectedStationId(station.id);
    setActiveTab('map');
  };

  const handleInspectCoordinatesOnMap = (lat: number, lon: number, name: string) => {
    // Find matching station or select nearest
    const found = stations.find(s => Math.abs(s.latitude - lat) < 0.05 && Math.abs(s.longitude - lon) < 0.05);
    if (found) {
      setSelectedStationId(found.id);
    }
    setActiveTab('map');
  };

  const handleSubmitReport = (report: CitizenFeedback) => {
    setCitizenReports(prev => [report, ...prev]);
  };

  // Font size class mapper
  const fontSizeClass = fontSizeLevel === -1 
    ? 'text-xs' 
    : fontSizeLevel === 1 
    ? 'text-base' 
    : fontSizeLevel === 2 
    ? 'text-lg' 
    : 'text-sm';

  const pendingReportsCount = citizenReports.filter(r => r.status === 'PENDING_REVIEW').length;

  return (
    <div className={`min-h-screen flex flex-col font-sans ${fontSizeClass} ${
      isHighContrast 
        ? 'bg-black text-white selection:bg-yellow-400 selection:text-black' 
        : 'bg-slate-100 text-slate-900 selection:bg-blue-800 selection:text-white'
    }`}>
      {/* Official Top Header with Live IST Clock & Accessibility Controls */}
      <Header
        fontSizeLevel={fontSizeLevel}
        onFontSizeChange={setFontSizeLevel}
        isHighContrast={isHighContrast}
        onToggleHighContrast={() => setIsHighContrast(!isHighContrast)}
        totalStationsCount={stations.length}
        totalEvsCount={totalEvsNational}
      />

      {/* Official Government Navy Navigation Bar */}
      <Navigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
        pendingFeedbackCount={pendingReportsCount}
      />

      {/* Main Tab Content Body */}
      <main className="flex-grow">
        {activeTab === 'overview' && (
          <NationalDashboard
            stations={stations}
            onNavigateToMap={() => setActiveTab('map')}
            onNavigateToVahan={() => setActiveTab('vahan')}
            onNavigateToGaps={() => setActiveTab('gaps')}
          />
        )}

        {activeTab === 'map' && (
          <InteractiveMap
            stations={stations}
            onAddStations={handleAddStations}
            selectedStationId={selectedStationId}
            onSelectStation={handleSelectStationFromMap}
          />
        )}

        {activeTab === 'vahan' && (
          <VahanAnalytics />
        )}

        {activeTab === 'directory' && (
          <StationDirectory
            stations={stations}
            onViewOnMap={handleViewStationOnMap}
          />
        )}

        {activeTab === 'gaps' && (
          <GapAnalysisView />
        )}

        {activeTab === 'recommendations' && (
          <RecommendationView
            onViewOnMap={handleInspectCoordinatesOnMap}
          />
        )}

        {activeTab === 'forecast' && (
          <ForecastingView />
        )}

        {activeTab === 'budget' && (
          <BudgetCalculatorView />
        )}

        {activeTab === 'safety' && (
          <IoTSafetyView />
        )}

        {activeTab === 'feedback' && (
          <CitizenFeedbackView
            reports={citizenReports}
            onSubmitReport={handleSubmitReport}
          />
        )}

        {activeTab === 'sources' && (
          <DataSourceManager
            onImportCustomStations={handleAddStations}
            stationsCount={stations.length}
          />
        )}
      </main>

      {/* Formal Government-Portal Footer */}
      <Footer />
    </div>
  );
}
