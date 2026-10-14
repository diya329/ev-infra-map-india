import React, { useState } from 'react';
import { CANDIDATE_RECOMMENDATIONS } from '../data/recommendations';
import { RecommendationSite } from '../types';
import { 
  Compass, 
  CheckCircle2, 
  AlertCircle, 
  Zap, 
  Layers, 
  Info, 
  MapPin
} from 'lucide-react';

interface RecommendationViewProps {
  onViewOnMap?: (lat: number, lon: number, name: string) => void;
}

export const RecommendationView: React.FC<RecommendationViewProps> = ({ onViewOnMap }) => {
  const [selectedSite, setSelectedSite] = useState<RecommendationSite>(CANDIDATE_RECOMMENDATIONS[0]);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-300 rounded shadow-xs p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-purple-900 bg-purple-100 px-2 py-0.5 rounded">
              Explainable Decision Support Engine
            </span>
            <span className="text-xs text-slate-500">PM E-DRIVE Public Infrastructure Planning Framework</span>
          </div>
          <h2 className="text-xl font-black text-[#0f2444] mt-1">
            Algorithmic Candidate Site Recommendations for EV Charging Expansion
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Ranked candidate sites determined by vehicle density, blackout corridors, power substation proximity, and commercial traffic.
          </p>
        </div>
      </div>

      {/* Mandatory Disclaimer Box */}
      <div className="bg-amber-50 border-l-4 border-amber-600 p-3.5 rounded-r text-xs text-amber-950 space-y-1">
        <div className="font-bold flex items-center space-x-1.5">
          <AlertCircle className="w-4 h-4 text-amber-700" />
          <span>Preliminary Candidate Sites vs Ground Feasibility Disclaimer</span>
        </div>
        <p className="leading-relaxed text-amber-900 text-[11px]">
          These recommendations represent priority computational scores based on publicly verifiable data (VAHAN registration volumes, OSM road topologies, and BEE station inventories). 
          <strong> Confirmed deployment requires ground verification</strong> including physical land lease allotment, local DISCOM transformer feeder capacity sanction, and municipal/NHAI clearances.
        </p>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Ranked List */}
        <div className="lg:col-span-1 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Top Priority Recommended Locations ({CANDIDATE_RECOMMENDATIONS.length})
          </h3>

          <div className="space-y-2">
            {CANDIDATE_RECOMMENDATIONS.map((site) => {
              const isSelected = selectedSite.id === site.id;
              return (
                <div
                  key={site.id}
                  onClick={() => setSelectedSite(site)}
                  className={`p-3 rounded border cursor-pointer transition-all ${
                    isSelected 
                      ? 'bg-blue-50/60 border-blue-800 shadow-xs' 
                      : 'bg-white border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                        {site.district}, {site.state}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 mt-0.5 leading-tight">
                        {site.candidateName}
                      </h4>
                    </div>
                    <div className="text-right">
                      <div className="text-base font-black text-blue-900 font-mono">
                        {site.priorityScore}
                      </div>
                      <span className="text-[9px] text-slate-400 block uppercase font-bold">Score</span>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-200">
                    <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                      site.urgency === 'HIGH' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      Urgency: {site.urgency}
                    </span>
                    <span className="text-slate-600 font-mono font-medium">
                      Est. ₹{site.estimatedInvestmentInrLakhs} Lakhs
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Detailed Explainability Card */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-slate-300 rounded shadow-xs p-5 space-y-5">
            {/* Header of Selected Site */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-200 gap-3">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="bg-blue-900 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                    Score: {selectedSite.priorityScore} / 100
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {selectedSite.district}, {selectedSite.state}
                  </span>
                </div>
                <h3 className="text-lg font-black text-slate-900 mt-1">
                  {selectedSite.candidateName}
                </h3>
                <span className="text-xs font-mono text-slate-500 block mt-0.5">
                  Approx GPS: {selectedSite.coordinates[0].toFixed(4)}° N, {selectedSite.coordinates[1].toFixed(4)}° E
                </span>
              </div>

              {onViewOnMap && (
                <button
                  onClick={() => onViewOnMap(selectedSite.coordinates[0], selectedSite.coordinates[1], selectedSite.candidateName)}
                  className="flex items-center space-x-1.5 px-3 py-2 bg-blue-800 hover:bg-blue-900 text-white rounded font-semibold text-xs shadow-xs"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Inspect on Map</span>
                </button>
              )}
            </div>

            {/* Rationale Narrative */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Mathematical Rationale & Strategic Importance
              </span>
              <p className="text-xs text-slate-800 mt-1 leading-relaxed bg-slate-50 p-3 rounded border border-slate-200">
                {selectedSite.rationale}
              </p>
            </div>

            {/* Factor Scores Breakdown */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                Multi-Factor Algorithmic Breakdown (0 - 100 Weighting)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="space-y-1 bg-slate-50 p-2.5 rounded border border-slate-200">
                  <div className="flex justify-between">
                    <span className="text-slate-700">EV Registration Density:</span>
                    <span className="font-bold font-mono text-blue-900">{selectedSite.factorScores.evRegistrationDensity}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div style={{ width: `${selectedSite.factorScores.evRegistrationDensity}%` }} className="bg-blue-700 h-full" />
                  </div>
                </div>

                <div className="space-y-1 bg-slate-50 p-2.5 rounded border border-slate-200">
                  <div className="flex justify-between">
                    <span className="text-slate-700">Existing Charger Deficit:</span>
                    <span className="font-bold font-mono text-red-700">{selectedSite.factorScores.chargerDeficit}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div style={{ width: `${selectedSite.factorScores.chargerDeficit}%` }} className="bg-red-600 h-full" />
                  </div>
                </div>

                <div className="space-y-1 bg-slate-50 p-2.5 rounded border border-slate-200">
                  <div className="flex justify-between">
                    <span className="text-slate-700">Highway & Corridor Traffic:</span>
                    <span className="font-bold font-mono text-amber-800">{selectedSite.factorScores.highwayTrafficWeight}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div style={{ width: `${selectedSite.factorScores.highwayTrafficWeight}%` }} className="bg-amber-600 h-full" />
                  </div>
                </div>

                <div className="space-y-1 bg-slate-50 p-2.5 rounded border border-slate-200">
                  <div className="flex justify-between">
                    <span className="text-slate-700">Grid Proximity & Feeder Line:</span>
                    <span className="font-bold font-mono text-emerald-800">{selectedSite.factorScores.gridProximityFeasibility}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div style={{ width: `${selectedSite.factorScores.gridProximityFeasibility}%` }} className="bg-emerald-600 h-full" />
                  </div>
                </div>
              </div>
            </div>

            {/* Recommended Hardware Configuration & Investment */}
            <div className="bg-blue-50/50 border border-blue-200 rounded p-3.5 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-900">
                  Recommended Equipment Mix
                </span>
                <span className="font-mono text-xs font-bold text-slate-900">
                  Est. CapEx: ₹{selectedSite.estimatedInvestmentInrLakhs} Lakhs
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-white p-2 rounded border border-blue-200">
                  <span className="text-slate-500 text-[10px] block">DC Fast 60 kW</span>
                  <span className="text-base font-bold text-blue-900 font-mono">
                    {selectedSite.recommendedChargerMix.dcFast60kW} Units
                  </span>
                </div>
                <div className="bg-white p-2 rounded border border-blue-200">
                  <span className="text-slate-500 text-[10px] block">DC Ultra-Fast 120 kW</span>
                  <span className="text-base font-bold text-purple-900 font-mono">
                    {selectedSite.recommendedChargerMix.dcUltraFast120kW} Units
                  </span>
                </div>
                <div className="bg-white p-2 rounded border border-blue-200">
                  <span className="text-slate-500 text-[10px] block">AC Type 2 (22 kW)</span>
                  <span className="text-base font-bold text-emerald-900 font-mono">
                    {selectedSite.recommendedChargerMix.acType2} Units
                  </span>
                </div>
              </div>
            </div>

            {/* Data Sources and Limitations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2 border-t border-slate-200">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  Verified Data Inputs Used:
                </span>
                <ul className="list-disc list-inside text-slate-700 mt-1 space-y-0.5">
                  {selectedSite.dataSources.map((ds, idx) => (
                    <li key={idx}>{ds}</li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  Critical Constraints & Pending Clearances:
                </span>
                <p className="text-slate-700 mt-1 leading-relaxed bg-amber-50/50 p-2 rounded border border-amber-200 text-[11px]">
                  {selectedSite.limitations}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
