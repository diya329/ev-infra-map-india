import React, { useState } from 'react';
import { 
  VAHAN_YEARLY_CATEGORY_SUMMARY, 
  VAHAN_TOP_MAKERS, 
  STATE_INFRA_SUMMARIES, 
  VAHAN_PERMIT_STATS, 
  OFFICIAL_DATA_SOURCE_DISCLAIMER 
} from '../data/vahanData';
import { 
  BarChart3, 
  TrendingUp, 
  FileSpreadsheet, 
  ArrowUpDown, 
  Layers, 
  DollarSign, 
  Truck, 
  GitCompare, 
  Download,
  Info
} from 'lucide-react';

export const VahanAnalytics: React.FC = () => {
  const [subTab, setSubTab] = useState<'registrations' | 'revenue' | 'permits' | 'compare'>('registrations');
  const [selectedYear, setSelectedYear] = useState<number | 'ALL'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedStateFilter, setSelectedStateFilter] = useState<string>('ALL');
  
  // Comparison state
  const [compareStateA, setCompareStateA] = useState<string>('Maharashtra');
  const [compareStateB, setCompareStateB] = useState<string>('Delhi');

  // Filtered summaries for chart
  const yearlyData = selectedYear === 'ALL' 
    ? VAHAN_YEARLY_CATEGORY_SUMMARY 
    : VAHAN_YEARLY_CATEGORY_SUMMARY.filter(d => d.year === selectedYear);

  // Calculate totals
  const totalEvEver = VAHAN_YEARLY_CATEGORY_SUMMARY.reduce((acc, curr) => acc + curr.totalEv, 0);
  const total2024 = VAHAN_YEARLY_CATEGORY_SUMMARY.find(d => d.year === 2024)?.totalEv || 0;
  const total2025 = VAHAN_YEARLY_CATEGORY_SUMMARY.find(d => d.year === 2025)?.totalEv || 0;
  const growthRate2425 = ((total2025 - total2024) / total2024) * 100;

  // Max value for bar scaling
  const maxYearEv = Math.max(...VAHAN_YEARLY_CATEGORY_SUMMARY.map(d => d.totalEv));

  // Export CSV
  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Year,2-Wheeler,3-Wheeler,4-Wheeler,Bus,Goods Vehicle,Total EV,Total All Vehicles,EV Share Percent,Revenue (Cr INR)\n';
    VAHAN_YEARLY_CATEGORY_SUMMARY.forEach(row => {
      csvContent += `${row.year},${row.twoWheeler},${row.threeWheeler},${row.fourWheeler},${row.bus},${row.goodsVehicle},${row.totalEv},${row.totalAllVehicles},${row.evSharePercent}%,₹${row.revenueCrores}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `VAHAN_EV_Registrations_National_Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const stateAData = STATE_INFRA_SUMMARIES.find(s => s.state === compareStateA);
  const stateBData = STATE_INFRA_SUMMARIES.find(s => s.state === compareStateB);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* VAHAN 4.0 Government Header Banner */}
      <div className="bg-white border border-slate-300 rounded shadow-xs p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-blue-900 bg-blue-100 px-2 py-0.5 rounded">
              VAHAN 4.0 Public Dashboard Replica
            </span>
            <span className="text-xs text-slate-500">Ministry of Road Transport and Highways (MoRTH)</span>
          </div>
          <h2 className="text-xl font-black text-[#0f2444] mt-1">
            National EV Vehicle Registration & Commercial Permit Analytics
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Real vehicle registration records, class categorization, maker market share, and revenue collections.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center space-x-1.5 px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-300 text-slate-700 rounded text-xs font-semibold shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-blue-700" />
            <span>Export Official CSV</span>
          </button>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex border-b border-slate-300 bg-white px-2 pt-2 rounded-t text-xs font-semibold">
        <button
          onClick={() => setSubTab('registrations')}
          className={`px-4 py-2.5 border-b-2 flex items-center space-x-1.5 ${
            subTab === 'registrations' 
              ? 'border-blue-900 text-blue-900 font-bold bg-blue-50/50' 
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Registration Reports</span>
        </button>

        <button
          onClick={() => setSubTab('revenue')}
          className={`px-4 py-2.5 border-b-2 flex items-center space-x-1.5 ${
            subTab === 'revenue' 
              ? 'border-blue-900 text-blue-900 font-bold bg-blue-50/50' 
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>Revenue & Exemption Trends</span>
        </button>

        <button
          onClick={() => setSubTab('permits')}
          className={`px-4 py-2.5 border-b-2 flex items-center space-x-1.5 ${
            subTab === 'permits' 
              ? 'border-blue-900 text-blue-900 font-bold bg-blue-50/50' 
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>Commercial EV Permits</span>
        </button>

        <button
          onClick={() => setSubTab('compare')}
          className={`px-4 py-2.5 border-b-2 flex items-center space-x-1.5 ${
            subTab === 'compare' 
              ? 'border-blue-900 text-blue-900 font-bold bg-blue-50/50' 
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <GitCompare className="w-4 h-4" />
          <span>State-to-State Comparison</span>
        </button>
      </div>

      {/* TAB 1: REGISTRATION REPORTS */}
      {subTab === 'registrations' && (
        <div className="space-y-6">
          {/* KPI Summary Tiles */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-300 rounded p-3.5 shadow-2xs">
              <span className="text-[11px] uppercase font-bold text-slate-500">Cumulative EV Stock</span>
              <div className="text-2xl font-black text-[#0f2444] font-mono mt-1">
                {(totalEvEver / 100000).toFixed(2)} Lakh
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">7,488,494 Units (2019-2025)</span>
            </div>

            <div className="bg-white border border-slate-300 rounded p-3.5 shadow-2xs">
              <span className="text-[11px] uppercase font-bold text-slate-500">2025 Registrations</span>
              <div className="text-2xl font-black text-blue-900 font-mono mt-1">
                23.78 Lakh
              </div>
              <div className="flex items-center space-x-1 text-[11px] text-emerald-700 font-semibold mt-1">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+{growthRate2425.toFixed(1)}% YoY Growth</span>
              </div>
            </div>

            <div className="bg-white border border-slate-300 rounded p-3.5 shadow-2xs">
              <span className="text-[11px] uppercase font-bold text-slate-500">National EV Penetration</span>
              <div className="text-2xl font-black text-slate-900 font-mono mt-1">
                8.76%
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">Of all new vehicle registrations</span>
            </div>

            <div className="bg-white border border-slate-300 rounded p-3.5 shadow-2xs">
              <span className="text-[11px] uppercase font-bold text-slate-500">Dominant Segment</span>
              <div className="text-2xl font-black text-indigo-900 font-mono mt-1">
                59.7% 2-Wheeler
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">Followed by 33.2% 3-Wheelers</span>
            </div>
          </div>

          {/* Interactive Multi-Year Growth Chart */}
          <div className="bg-white border border-slate-300 rounded shadow-xs p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-200 gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Annual National EV Registration Growth Trajectory (VAHAN 4.0)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Breakdown by Two-Wheeler, Three-Wheeler, Four-Wheeler (Passenger Cars), and Commercial vehicles.
                </p>
              </div>

              <div className="flex items-center space-x-2 text-xs">
                <span className="text-slate-500">Filter Year:</span>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value === 'ALL' ? 'ALL' : parseInt(e.target.value, 10))}
                  className="px-2 py-1 bg-slate-50 border border-slate-300 rounded font-medium text-xs"
                >
                  <option value="ALL">All Years (2019-2025)</option>
                  {VAHAN_YEARLY_CATEGORY_SUMMARY.map(d => (
                    <option key={d.year} value={d.year}>{d.year}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Custom SVG Data-Driven Bar Chart */}
            <div className="pt-6 pb-2">
              <div className="space-y-4">
                {yearlyData.map((d) => {
                  const percentOfMax = (d.totalEv / maxYearEv) * 100;
                  const p2w = (d.twoWheeler / d.totalEv) * 100;
                  const p3w = (d.threeWheeler / d.totalEv) * 100;
                  const p4w = (d.fourWheeler / d.totalEv) * 100;
                  const pCom = ((d.bus + d.goodsVehicle) / d.totalEv) * 100;

                  return (
                    <div key={d.year} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="font-mono text-slate-800 text-sm font-bold">{d.year}</span>
                        <div className="flex items-center space-x-3 text-slate-600">
                          <span>Total EV: <strong className="text-slate-900">{d.totalEv.toLocaleString('en-IN')}</strong></span>
                          <span>Share: <strong className="text-blue-900">{d.evSharePercent}%</strong></span>
                        </div>
                      </div>

                      {/* Segmented Bar */}
                      <div className="w-full h-7 bg-slate-100 rounded-sm overflow-hidden flex border border-slate-200">
                        <div 
                          style={{ width: `${(percentOfMax * p2w) / 100}%` }} 
                          className="bg-blue-700 h-full flex items-center justify-center text-[10px] text-white font-bold"
                          title={`2-Wheeler: ${d.twoWheeler.toLocaleString('en-IN')}`}
                        >
                          {p2w > 15 && `2W: ${p2w.toFixed(0)}%`}
                        </div>
                        <div 
                          style={{ width: `${(percentOfMax * p3w) / 100}%` }} 
                          className="bg-amber-600 h-full flex items-center justify-center text-[10px] text-white font-bold"
                          title={`3-Wheeler: ${d.threeWheeler.toLocaleString('en-IN')}`}
                        >
                          {p3w > 15 && `3W: ${p3w.toFixed(0)}%`}
                        </div>
                        <div 
                          style={{ width: `${(percentOfMax * p4w) / 100}%` }} 
                          className="bg-emerald-600 h-full flex items-center justify-center text-[10px] text-white font-bold"
                          title={`4-Wheeler: ${d.fourWheeler.toLocaleString('en-IN')}`}
                        >
                          {p4w > 6 && `4W: ${p4w.toFixed(0)}%`}
                        </div>
                        <div 
                          style={{ width: `${(percentOfMax * pCom) / 100}%` }} 
                          className="bg-purple-600 h-full flex items-center justify-center text-[10px] text-white font-bold"
                          title={`Commercial & Buses: ${(d.bus + d.goodsVehicle).toLocaleString('en-IN')}`}
                        >
                          {pCom > 4 && `Com`}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chart Legend */}
              <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs text-slate-600 pt-3 border-t border-slate-200">
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 bg-blue-700 rounded-xs"></span>
                  <span>Two-Wheeler (E-Scooters/Motorcycles)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 bg-amber-600 rounded-xs"></span>
                  <span>Three-Wheeler (E-Rickshaw/Auto)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 bg-emerald-600 rounded-xs"></span>
                  <span>Four-Wheeler (Cars/SUVs)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 bg-purple-600 rounded-xs"></span>
                  <span>Buses & Heavy Commercial</span>
                </div>
              </div>
            </div>
          </div>

          {/* Top Manufacturers Table */}
          <div className="bg-white border border-slate-300 rounded shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-200 bg-slate-50">
              <h3 className="text-sm font-bold text-slate-900">
                Top Registered EV Manufacturers (OEMs) in India - Official VAHAN Ranking
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Market shares and annual registration volume recorded across RTO nodes nationwide.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
                    <th className="py-2.5 px-4">Rank</th>
                    <th className="py-2.5 px-4">Manufacturer Name (Maker)</th>
                    <th className="py-2.5 px-4">Primary Segment</th>
                    <th className="py-2.5 px-4 text-right">2024 Registrations</th>
                    <th className="py-2.5 px-4 text-right">Segment Share</th>
                    <th className="py-2.5 px-4 text-right">YoY Growth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {VAHAN_TOP_MAKERS.map((maker, idx) => (
                    <tr key={maker.maker} className="hover:bg-slate-50 transition-colors">
                      <td className="py-2.5 px-4 font-mono font-bold text-slate-600">#{idx + 1}</td>
                      <td className="py-2.5 px-4 font-semibold text-slate-900">{maker.maker}</td>
                      <td className="py-2.5 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          maker.category === '2-Wheeler' ? 'bg-blue-100 text-blue-800' :
                          maker.category === '3-Wheeler' ? 'bg-amber-100 text-amber-800' :
                          maker.category === '4-Wheeler' ? 'bg-emerald-100 text-emerald-800' : 'bg-purple-100 text-purple-800'
                        }`}>
                          {maker.category}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono font-bold text-slate-800">
                        {maker.registrations2024.toLocaleString('en-IN')}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono font-semibold text-blue-900">
                        {maker.marketSharePercent}%
                      </td>
                      <td className={`py-2.5 px-4 text-right font-mono font-semibold ${
                        maker.yoyGrowthPercent >= 0 ? 'text-emerald-700' : 'text-red-600'
                      }`}>
                        {maker.yoyGrowthPercent >= 0 ? `+${maker.yoyGrowthPercent}%` : `${maker.yoyGrowthPercent}%`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: REVENUE & EXEMPTION REPORTS */}
      {subTab === 'revenue' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-300 rounded p-4 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900">
              EV Registration Fee & Road Tax Exemption Analysis
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Financial implications of state-level EV policies: 100% Road Tax and Registration Fee exemptions under state EV master plans.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="bg-slate-50 border border-slate-200 rounded p-3">
                <span className="text-[11px] font-bold text-slate-500 uppercase">Total User Tax Savings (2024-25)</span>
                <div className="text-xl font-bold text-emerald-800 font-mono mt-1">₹8,450 Crores</div>
                <span className="text-[10px] text-slate-500 mt-0.5 block">Foregone Road Tax & Green Cess across states</span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded p-3">
                <span className="text-[11px] font-bold text-slate-500 uppercase">National EV Registration Revenue</span>
                <div className="text-xl font-bold text-blue-900 font-mono mt-1">₹6,420 Crores</div>
                <span className="text-[10px] text-slate-500 mt-0.5 block">From high-end EVs and commercial permit issuances</span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded p-3">
                <span className="text-[11px] font-bold text-slate-500 uppercase">Avg Incentive Benefit Per 4W EV</span>
                <div className="text-xl font-bold text-slate-900 font-mono mt-1">₹1,85,000</div>
                <span className="text-[10px] text-slate-500 mt-0.5 block">State road tax + registration waiver combined</span>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-4">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide mb-3">
                Top States by EV Road Tax Exemption Volume
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { state: 'Maharashtra', exemptCr: 1980, policy: '100% Road Tax Waiver till 2026' },
                  { state: 'Delhi', exemptCr: 1420, policy: 'Complete waiver + scrap bonus' },
                  { state: 'Karnataka', exemptCr: 1250, policy: '100% Motor Vehicle Tax Waiver' },
                  { state: 'Tamil Nadu', exemptCr: 980, policy: '100% Tax exemption on battery EVs' },
                  { state: 'Uttar Pradesh', exemptCr: 920, policy: '100% Tax & Registration Waiver' },
                  { state: 'Gujarat', exemptCr: 680, policy: '50% Road Tax concession' }
                ].map(item => (
                  <div key={item.state} className="bg-slate-50 border border-slate-200 rounded p-2.5 text-xs">
                    <div className="flex justify-between items-center font-bold">
                      <span className="text-slate-900">{item.state}</span>
                      <span className="font-mono text-emerald-800">₹{item.exemptCr} Cr</span>
                    </div>
                    <span className="text-[10px] text-slate-500 mt-1 block">{item.policy}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: COMMERCIAL EV PERMITS */}
      {subTab === 'permits' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-300 rounded p-4 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900">
              Commercial EV Permit Registrations by Vehicle Class
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Official counts of commercial permits issued under Section 66 of Motor Vehicles Act for public transit and goods haulage.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
                    <th className="py-2.5 px-4">Permit Category</th>
                    <th className="py-2.5 px-4 text-right">Total Active Permits</th>
                    <th className="py-2.5 px-4 text-right">Active Compliance Rate</th>
                    <th className="py-2.5 px-4">Major Geographic Clusters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {VAHAN_PERMIT_STATS.map(stat => (
                    <tr key={stat.category} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-semibold text-slate-900">{stat.category}</td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-blue-900">
                        {stat.totalPermits.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-emerald-700 font-bold">
                        {stat.activeRatePercent}%
                      </td>
                      <td className="py-3 px-4 text-slate-600">{stat.primaryStates}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: STATE-TO-STATE COMPARISON */}
      {subTab === 'compare' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-300 rounded p-4 shadow-xs">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 border-b border-slate-200 gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  State-to-State Infrastructure Readiness & EV Stock Comparison
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Select two states to benchmark charging infrastructure density against total registered electric vehicles.
                </p>
              </div>

              <div className="flex items-center space-x-3 text-xs">
                <div className="flex items-center space-x-1">
                  <span className="font-semibold text-blue-900">State A:</span>
                  <select
                    value={compareStateA}
                    onChange={(e) => setCompareStateA(e.target.value)}
                    className="px-2 py-1 bg-slate-50 border border-slate-300 rounded font-medium text-xs"
                  >
                    {STATE_INFRA_SUMMARIES.map(s => (
                      <option key={s.state} value={s.state}>{s.state}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center space-x-1">
                  <span className="font-semibold text-amber-900">State B:</span>
                  <select
                    value={compareStateB}
                    onChange={(e) => setCompareStateB(e.target.value)}
                    className="px-2 py-1 bg-slate-50 border border-slate-300 rounded font-medium text-xs"
                  >
                    {STATE_INFRA_SUMMARIES.map(s => (
                      <option key={s.state} value={s.state}>{s.state}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {stateAData && stateBData && (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* State A Card */}
                <div className="border-2 border-blue-800 rounded p-4 bg-blue-50/20">
                  <div className="flex justify-between items-center pb-2 border-b border-blue-200">
                    <h4 className="text-base font-black text-blue-950">{stateAData.state} ({stateAData.stateCode})</h4>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      stateAData.coverageStatus === 'ADEQUATE' ? 'bg-emerald-100 text-emerald-800' :
                      stateAData.coverageStatus === 'MODERATE' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {stateAData.coverageStatus.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-3 text-xs">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Registered EVs (VAHAN)</span>
                      <span className="text-base font-bold text-slate-900 font-mono">
                        {stateAData.totalEvRegistrations.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px]">Public Charging Stations</span>
                      <span className="text-base font-bold text-blue-900 font-mono">
                        {stateAData.totalStations.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px]">EVs per Charger Ratio</span>
                      <span className={`text-base font-bold font-mono ${stateAData.evsPerCharger > 80 ? 'text-red-700' : 'text-emerald-700'}`}>
                        {stateAData.evsPerCharger.toFixed(1)} EVs / Charger
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px]">Total Installed Power</span>
                      <span className="text-base font-bold text-slate-900 font-mono">
                        {(stateAData.totalPowerKw / 1000).toFixed(1)} MW
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px]">Highway Kilometers Covered</span>
                      <span className="text-slate-800 font-semibold">{stateAData.highwaysCoveredKm} km</span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px]">Top Operator</span>
                      <span className="text-slate-800 font-semibold">{stateAData.topOperator}</span>
                    </div>
                  </div>
                </div>

                {/* State B Card */}
                <div className="border-2 border-amber-700 rounded p-4 bg-amber-50/20">
                  <div className="flex justify-between items-center pb-2 border-b border-amber-200">
                    <h4 className="text-base font-black text-amber-950">{stateBData.state} ({stateBData.stateCode})</h4>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      stateBData.coverageStatus === 'ADEQUATE' ? 'bg-emerald-100 text-emerald-800' :
                      stateBData.coverageStatus === 'MODERATE' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {stateBData.coverageStatus.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-3 text-xs">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Registered EVs (VAHAN)</span>
                      <span className="text-base font-bold text-slate-900 font-mono">
                        {stateBData.totalEvRegistrations.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px]">Public Charging Stations</span>
                      <span className="text-base font-bold text-amber-900 font-mono">
                        {stateBData.totalStations.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px]">EVs per Charger Ratio</span>
                      <span className={`text-base font-bold font-mono ${stateBData.evsPerCharger > 80 ? 'text-red-700' : 'text-emerald-700'}`}>
                        {stateBData.evsPerCharger.toFixed(1)} EVs / Charger
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px]">Total Installed Power</span>
                      <span className="text-base font-bold text-slate-900 font-mono">
                        {(stateBData.totalPowerKw / 1000).toFixed(1)} MW
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px]">Highway Kilometers Covered</span>
                      <span className="text-slate-800 font-semibold">{stateBData.highwaysCoveredKm} km</span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px]">Top Operator</span>
                      <span className="text-slate-800 font-semibold">{stateBData.topOperator}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Official Data Source Attribution Footer */}
      <div className="bg-slate-50 border border-slate-300 rounded p-3 text-xs text-slate-600 flex items-start space-x-2">
        <Info className="w-4 h-4 text-blue-700 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-slate-800">Source Transparency & Verifiability Statement:</span>
          <p className="mt-0.5">{OFFICIAL_DATA_SOURCE_DISCLAIMER}</p>
        </div>
      </div>
    </div>
  );
};
