import React, { useState } from 'react';
import { STATE_INFRA_SUMMARIES } from '../data/vahanData';
import { HIGHWAY_CORRIDORS } from '../data/highwayCorridors';
import { 
  AlertTriangle, 
  ShieldCheck, 
  Sliders, 
  Compass, 
  Navigation, 
  HelpCircle, 
  Layers, 
  Info,
  CheckCircle2,
  XCircle
} from 'lucide-react';

export const GapAnalysisView: React.FC = () => {
  const [highwayGapThresholdKm, setHighwayGapThresholdKm] = useState<number>(25);
  const [stateFilterStatus, setStateFilterStatus] = useState<'ALL' | 'CRITICAL_GAP' | 'MODERATE' | 'ADEQUATE'>('ALL');

  // Filter highway corridors based on the configurable threshold
  const evaluatedCorridors = HIGHWAY_CORRIDORS.map(c => {
    const isExceeded = c.maxGapKm > highwayGapThresholdKm;
    return {
      ...c,
      isThresholdExceeded: isExceeded,
      deficitKm: Math.max(0, c.maxGapKm - highwayGapThresholdKm)
    };
  });

  const compliantCount = evaluatedCorridors.filter(c => !c.isThresholdExceeded).length;
  const deficitCount = evaluatedCorridors.filter(c => c.isThresholdExceeded).length;

  const filteredStates = STATE_INFRA_SUMMARIES.filter(s => {
    if (stateFilterStatus === 'ALL') return true;
    return s.coverageStatus === stateFilterStatus;
  });

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Gap Analysis Header Banner */}
      <div className="bg-white border border-slate-300 rounded shadow-xs p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-red-900 bg-red-100 px-2 py-0.5 rounded">
              Infrastructure Gap & Highway Corridor Audit
            </span>
            <span className="text-xs text-slate-500">Ministry of Power EV Grid Readiness Benchmark</span>
          </div>
          <h2 className="text-xl font-black text-[#0f2444] mt-1">
            National EV Infrastructure Gap & Highway Coverage Intelligence
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Transparent algorithmic analysis of state charger deficits, EVs-to-charger density, and national highway corridor blackouts.
          </p>
        </div>

        {/* Highway Threshold Controller */}
        <div className="bg-slate-50 border border-slate-300 rounded p-3 text-xs min-w-[280px]">
          <div className="flex justify-between items-center font-bold text-slate-800">
            <span className="flex items-center space-x-1">
              <Sliders className="w-3.5 h-3.5 text-blue-800" />
              <span>Max Highway Gap Threshold:</span>
            </span>
            <span className="font-mono text-blue-900 text-sm">{highwayGapThresholdKm} km</span>
          </div>
          <input
            type="range"
            min={15}
            max={60}
            step={5}
            value={highwayGapThresholdKm}
            onChange={(e) => setHighwayGapThresholdKm(parseInt(e.target.value, 10))}
            className="w-full mt-2 accent-blue-900 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1">
            <span>15 km (Urban tight)</span>
            <span>25 km (Standard MoP)</span>
            <span>60 km (Relaxed)</span>
          </div>
        </div>
      </div>

      {/* Methodology & Limitations Box */}
      <div className="bg-blue-50 border-l-4 border-blue-900 p-3.5 rounded-r text-xs text-blue-950 space-y-1">
        <div className="font-bold flex items-center space-x-1.5">
          <Info className="w-4 h-4 text-blue-800" />
          <span>Documented Methodology & Mathematical Constraints</span>
        </div>
        <p className="leading-relaxed text-blue-900 text-[11px]">
          1. <strong>State Level Classification:</strong> Green (Adequate: &lt;55 EVs/charger); Yellow (Moderate: 55–80 EVs/charger); Red (Critical Gap: &gt;80 EVs/charger).
          <br />
          2. <strong>Highway Corridors:</strong> Evaluated using registered highway node locations and distance along road geometry. 
          <em className="text-blue-950 font-semibold"> (Note: Straight-line distances are NOT equated to driving routes. Nationwide corridor coverage is constrained by available registered geospatial nodes).</em>
        </p>
      </div>

      {/* Highway Corridors Evaluation Section */}
      <div className="bg-white border border-slate-300 rounded shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              National Highway Corridors Audit (Threshold: {highwayGapThresholdKm} km)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Evaluating key national expressways for charging blackouts exceeding the configurable {highwayGapThresholdKm} km threshold.
            </p>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <span className="text-emerald-800 font-semibold flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Compliant: {compliantCount}</span>
            </span>
            <span className="text-red-700 font-semibold flex items-center space-x-1">
              <XCircle className="w-3.5 h-3.5 text-red-600" />
              <span>Gaps Exceeded: {deficitCount}</span>
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
                <th className="py-2.5 px-4">Highway Code & Name</th>
                <th className="py-2.5 px-4">Terminals</th>
                <th className="py-2.5 px-4 text-right">Length</th>
                <th className="py-2.5 px-4 text-right">Stations</th>
                <th className="py-2.5 px-4 text-right">Max Gap</th>
                <th className="py-2.5 px-4">Critical Gap Location & Settlements</th>
                <th className="py-2.5 px-4 text-center">Compliance Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {evaluatedCorridors.map(c => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4">
                    <span className="font-bold text-slate-900 block">{c.highwayCode}</span>
                    <span className="text-slate-500 text-[11px]">{c.highwayName}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-700 font-medium">
                    {c.startPoint} ➔ {c.endPoint}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-slate-800 font-semibold">
                    {c.totalLengthKm} km
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-blue-900 font-bold">
                    {c.stationCount}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold">
                    <span className={c.isThresholdExceeded ? 'text-red-700' : 'text-emerald-700'}>
                      {c.maxGapKm} km
                    </span>
                    {c.isThresholdExceeded && (
                      <span className="block text-[9px] text-red-600 font-normal">
                        (+{c.deficitKm} km over limit)
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-slate-900 font-semibold">{c.gapLocation}</div>
                    <span className="text-slate-500 text-[10px] block mt-0.5">
                      Nearby settlements: {c.nearbySettlement}
                    </span>
                    <span className="text-blue-800 text-[10px] font-medium block mt-0.5">
                      Candidate Sites: {c.candidateSites.join(', ')}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      !c.isThresholdExceeded 
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                        : 'bg-red-100 text-red-800 border border-red-300'
                    }`}>
                      {!c.isThresholdExceeded ? 'COMPLIANT' : 'GAP EXCEEDED'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* State-wise Coverage Classification */}
      <div className="bg-white border border-slate-300 rounded shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              State-Wise EV Infrastructure Density & Deficit Ranking (All 36 States/UTs)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Comparative analysis based on cumulative VAHAN registered electric vehicles and active public chargers.
            </p>
          </div>

          <div className="flex items-center space-x-1.5 text-xs">
            <span className="text-slate-500 font-medium">Filter Status:</span>
            <select
              value={stateFilterStatus}
              onChange={(e) => setStateFilterStatus(e.target.value as any)}
              className="px-2 py-1 bg-slate-50 border border-slate-300 rounded font-medium text-xs text-slate-800"
            >
              <option value="ALL">All States / UTs ({STATE_INFRA_SUMMARIES.length})</option>
              <option value="CRITICAL_GAP">Critical Gap (&gt;80 EVs/Charger)</option>
              <option value="MODERATE">Moderate (55-80 EVs/Charger)</option>
              <option value="ADEQUATE">Adequate (&lt;55 EVs/Charger)</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto max-h-[500px]">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="sticky top-0 z-10">
              <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
                <th className="py-2.5 px-4 bg-slate-100">State / Union Territory</th>
                <th className="py-2.5 px-4 text-right bg-slate-100">Public Chargers</th>
                <th className="py-2.5 px-4 text-right bg-slate-100">Registered EVs (VAHAN)</th>
                <th className="py-2.5 px-4 text-right bg-slate-100">EVs per Charger Ratio</th>
                <th className="py-2.5 px-4 text-center bg-slate-100">Coverage Status</th>
                <th className="py-2.5 px-4 text-right bg-slate-100">Recommended New Stations</th>
                <th className="py-2.5 px-4 bg-slate-100">Lead Operator</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredStates.map((st) => (
                <tr key={st.state} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-bold text-slate-900">
                    {st.state} <span className="font-mono text-slate-500 text-[10px]">({st.stateCode})</span>
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono font-bold text-blue-900">
                    {st.totalStations.toLocaleString('en-IN')}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono font-semibold text-slate-800">
                    {st.totalEvRegistrations.toLocaleString('en-IN')}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono font-bold">
                    <span className={
                      st.evsPerCharger > 80 ? 'text-red-700' :
                      st.evsPerCharger > 55 ? 'text-amber-700' : 'text-emerald-700'
                    }>
                      {st.evsPerCharger.toFixed(1)}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      st.coverageStatus === 'ADEQUATE' ? 'bg-emerald-100 text-emerald-800' :
                      st.coverageStatus === 'MODERATE' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {st.coverageStatus.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono font-bold text-purple-900">
                    +{st.recommendedNewStations} Stations
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {st.topOperator}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
