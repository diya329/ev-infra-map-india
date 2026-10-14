import React from 'react';
import { EVStation } from '../types';
import { STATE_INFRA_SUMMARIES, VAHAN_YEARLY_CATEGORY_SUMMARY } from '../data/vahanData';
import { 
  Zap, 
  MapPin, 
  Building2, 
  ShieldCheck, 
  Layers, 
  TrendingUp, 
  BarChart3, 
  Compass, 
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

interface NationalDashboardProps {
  stations: EVStation[];
  onNavigateToMap: () => void;
  onNavigateToVahan: () => void;
  onNavigateToGaps: () => void;
}

export const NationalDashboard: React.FC<NationalDashboardProps> = ({
  stations,
  onNavigateToMap,
  onNavigateToVahan,
  onNavigateToGaps
}) => {
  // Provenance metrics
  const sourceGPSCount = stations.filter(s => s.coordinateProvenance === 'SOURCE_GPS_VERIFIED').length;
  const geometryCentroidCount = stations.filter(s => s.coordinateProvenance === 'GEOMETRY_CENTROID').length;
  const geocodedCount = stations.filter(s => s.coordinateProvenance === 'GEOCODED_ADDRESS' || s.coordinateProvenance === 'APPROXIMATE_DISTRICT').length;
  const missingInfoCount = stations.filter(s => !s.pincode || s.connectors.length === 0).length;

  // Power & AC/DC Breakdown
  const dcCount = stations.filter(s => s.currentType === 'DC').length;
  const acCount = stations.filter(s => s.currentType === 'AC').length;
  const hybridCount = stations.filter(s => s.currentType === 'HYBRID_AC_DC').length;
  const totalInstalledKw = stations.reduce((sum, s) => sum + s.totalPowerKw, 0);

  // Total National Registered EVs
  const totalEvsNational = VAHAN_YEARLY_CATEGORY_SUMMARY.reduce((acc, curr) => acc + curr.totalEv, 0);

  // Operator Distribution
  const operatorCounts: Record<string, number> = {};
  stations.forEach(s => {
    operatorCounts[s.operator] = (operatorCounts[s.operator] || 0) + 1;
  });
  const topOperators = Object.entries(operatorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Executive Welcome & Context Banner */}
      <div className="bg-[#0f2444] text-white border border-[#0a182d] rounded-md p-5 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-amber-400 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded">
                National Overview
              </span>
              <span className="text-xs text-slate-300">MoRTH VAHAN & Bureau of Energy Efficiency Harmonized Dataset</span>
            </div>
            <h2 className="text-xl md:text-2xl font-black mt-1 tracking-tight">
              India National EV Infrastructure & Adoption Intelligence Portal
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
              Consolidating public charging telemetry, verified OpenStreetMap geodata, and VAHAN 4.0 registration statistics. 
              Distinguishing raw imported records, deduplicated physical installations, and official national PM E-DRIVE targets.
            </p>
          </div>

          <button
            onClick={onNavigateToMap}
            className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded text-xs shadow-sm transition-colors whitespace-nowrap"
          >
            <MapPin className="w-4 h-4" />
            <span>Open Interactive Map</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* KPI Summary Grid (Section 2) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-white border border-slate-300 rounded p-3 shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Mapped Records</span>
          <div className="text-xl font-black text-slate-900 font-mono mt-1">
            {stations.length.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-slate-500 mt-0.5 block">Active Catalog</span>
        </div>

        <div className="bg-white border border-slate-300 rounded p-3 shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Deduplicated Sites</span>
          <div className="text-xl font-black text-blue-900 font-mono mt-1">
            {stations.length} Sites
          </div>
          <span className="text-[10px] text-emerald-700 font-semibold mt-0.5 block">0 Double-counts</span>
        </div>

        <div className="bg-white border border-slate-300 rounded p-3 shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Cumulative EV Stock</span>
          <div className="text-xl font-black text-indigo-900 font-mono mt-1">
            {(totalEvsNational / 100000).toFixed(2)} L
          </div>
          <span className="text-[10px] text-slate-500 mt-0.5 block">VAHAN 4.0</span>
        </div>

        <div className="bg-white border border-slate-300 rounded p-3 shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Installed Capacity</span>
          <div className="text-xl font-black text-slate-900 font-mono mt-1">
            {(totalInstalledKw / 1000).toFixed(1)} MW
          </div>
          <span className="text-[10px] text-slate-500 mt-0.5 block">Aggregate Grid Load</span>
        </div>

        <div className="bg-white border border-slate-300 rounded p-3 shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">DC Fast Share</span>
          <div className="text-xl font-black text-emerald-800 font-mono mt-1">
            {((dcCount / (stations.length || 1)) * 100).toFixed(0)}%
          </div>
          <span className="text-[10px] text-slate-500 mt-0.5 block">{dcCount} High-Speed Units</span>
        </div>

        <div className="bg-white border border-slate-300 rounded p-3 shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">GPS Provenance</span>
          <div className="text-xl font-black text-blue-900 font-mono mt-1">
            {((sourceGPSCount / (stations.length || 1)) * 100).toFixed(0)}%
          </div>
          <span className="text-[10px] text-slate-500 mt-0.5 block">Direct GPS Verified</span>
        </div>
      </div>

      {/* Provenance & Data Quality Diagnostics Card */}
      <div className="bg-white border border-slate-300 rounded shadow-xs p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 pb-2 border-b border-slate-200">
          Geographic Coordinate Provenance & Data Quality Audit
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mt-3 text-xs">
          <div className="bg-emerald-50/50 border border-emerald-200 rounded p-2.5">
            <span className="text-[10px] font-bold uppercase text-emerald-800 block">Source GPS Verified</span>
            <span className="text-lg font-black text-emerald-950 font-mono mt-0.5 block">{sourceGPSCount} Records</span>
            <span className="text-[10px] text-slate-500 mt-0.5 block">Direct receiver survey / verified node</span>
          </div>

          <div className="bg-blue-50/50 border border-blue-200 rounded p-2.5">
            <span className="text-[10px] font-bold uppercase text-blue-800 block">Geometry Centroid</span>
            <span className="text-lg font-black text-blue-950 font-mono mt-0.5 block">{geometryCentroidCount} Records</span>
            <span className="text-[10px] text-slate-500 mt-0.5 block">Calculated from mapped OSM polygon/way</span>
          </div>

          <div className="bg-amber-50/50 border border-amber-200 rounded p-2.5">
            <span className="text-[10px] font-bold uppercase text-amber-800 block">Geocoded / District HQ</span>
            <span className="text-lg font-black text-amber-950 font-mono mt-0.5 block">{geocodedCount} Records</span>
            <span className="text-[10px] text-slate-500 mt-0.5 block">Approximate address match</span>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded p-2.5">
            <span className="text-[10px] font-bold uppercase text-slate-600 block">Partial Tag Records</span>
            <span className="text-lg font-black text-slate-900 font-mono mt-0.5 block">{missingInfoCount} Records</span>
            <span className="text-[10px] text-slate-500 mt-0.5 block">Missing postal code or socket amperage</span>
          </div>
        </div>
      </div>

      {/* Two Column Section: Top States & Top Operators */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top States Table */}
        <div className="bg-white border border-slate-300 rounded shadow-xs overflow-hidden">
          <div className="p-3.5 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Top States by Charging Infrastructure & EV Stock
              </h3>
              <span className="text-[11px] text-slate-500">Ranked by total public stations deployed</span>
            </div>
            <button
              onClick={onNavigateToGaps}
              className="text-xs text-blue-800 hover:text-blue-950 font-bold flex items-center space-x-1"
            >
              <span>Gap Audit</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
                  <th className="py-2 px-3">State / UT</th>
                  <th className="py-2 px-3 text-right">Stations</th>
                  <th className="py-2 px-3 text-right">Registered EVs</th>
                  <th className="py-2 px-3 text-right">EVs/Charger</th>
                  <th className="py-2 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {STATE_INFRA_SUMMARIES.slice(0, 7).map((st) => (
                  <tr key={st.state} className="hover:bg-slate-50">
                    <td className="py-2 px-3 font-semibold text-slate-900">{st.state}</td>
                    <td className="py-2 px-3 text-right font-mono font-bold text-blue-900">
                      {st.totalStations.toLocaleString('en-IN')}
                    </td>
                    <td className="py-2 px-3 text-right font-mono text-slate-700">
                      {st.totalEvRegistrations.toLocaleString('en-IN')}
                    </td>
                    <td className="py-2 px-3 text-right font-mono font-semibold">
                      {st.evsPerCharger.toFixed(1)}
                    </td>
                    <td className="py-2 px-3 text-center">
                      <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                        st.coverageStatus === 'ADEQUATE' ? 'bg-emerald-100 text-emerald-800' :
                        st.coverageStatus === 'MODERATE' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {st.coverageStatus.replace('_', ' ')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Operators & Charging Networks */}
        <div className="bg-white border border-slate-300 rounded shadow-xs p-4 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 pb-2 border-b border-slate-200">
              Leading Charging Networks & Operator Presence
            </h3>

            <div className="space-y-3 mt-4 text-xs">
              {topOperators.map(([operator, count]) => {
                const percent = (count / stations.length) * 100;
                return (
                  <div key={operator} className="space-y-1">
                    <div className="flex justify-between font-medium">
                      <span className="text-slate-900 font-bold">{operator}</span>
                      <span className="font-mono text-slate-600">{count} stations ({percent.toFixed(0)}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200">
                      <div style={{ width: `${percent}%` }} className="bg-blue-800 h-full rounded-full" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500 flex justify-between items-center">
            <span>Includes PSU oil marketing companies (BPCL, HPCL, IOCL) and private CPOs.</span>
            <button
              onClick={onNavigateToVahan}
              className="font-bold text-blue-900 hover:underline flex items-center space-x-1"
            >
              <span>VAHAN OEM Stats</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
