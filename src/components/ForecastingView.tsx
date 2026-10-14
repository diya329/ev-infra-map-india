import React, { useState } from 'react';
import { calculateForecasts, DEFAULT_FORECAST_PARAMS, ForecastModelParams } from '../services/forecastingService';
import { 
  TrendingUp, 
  Zap, 
  BarChart3, 
  Sliders, 
  DollarSign, 
  Layers, 
  Info,
  Calendar
} from 'lucide-react';

export const ForecastingView: React.FC = () => {
  const [params, setParams] = useState<ForecastModelParams>(DEFAULT_FORECAST_PARAMS);

  // Calculate scenarios
  const scenarios = calculateForecasts(2025, 2378000, 21500, params);

  // Maximum value for SVG chart scaling
  const maxEvStock = Math.max(...scenarios.map(s => s.evStockProjected));

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-300 rounded shadow-xs p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-blue-900 bg-blue-100 px-2 py-0.5 rounded">
              Scenario Simulation & Grid Load Forecasting
            </span>
            <span className="text-xs text-slate-500">Ministry of Power 2030 EV Roadmap Alignment</span>
          </div>
          <h2 className="text-xl font-black text-[#0f2444] mt-1">
            National EV Fleet Growth & Public Charger Requirement Projection (2025–2030)
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Configurable projection model estimating vehicle stock, charger requirements, grid peak MW demand, and capital investment.
          </p>
        </div>
      </div>

      {/* Interactive Assumption Sliders */}
      <div className="bg-white border border-slate-300 rounded p-4 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1.5 pb-2 border-b border-slate-200">
          <Sliders className="w-3.5 h-3.5 text-blue-900" />
          <span>Configurable Simulation Parameters</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-3 text-xs">
          {/* Annual Growth Rate */}
          <div className="bg-slate-50 p-3 rounded border border-slate-200">
            <div className="flex justify-between font-bold text-slate-800">
              <span>Annual EV Growth Rate:</span>
              <span className="font-mono text-blue-900">{params.annualGrowthRatePercent}%</span>
            </div>
            <input
              type="range"
              min={15}
              max={55}
              step={1}
              value={params.annualGrowthRatePercent}
              onChange={(e) => setParams({ ...params, annualGrowthRatePercent: parseInt(e.target.value, 10) })}
              className="w-full mt-2 accent-blue-900 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 block mt-1">Historical 2022-2024 avg: ~36%</span>
          </div>

          {/* Target EVs per Charger */}
          <div className="bg-slate-50 p-3 rounded border border-slate-200">
            <div className="flex justify-between font-bold text-slate-800">
              <span>Target EVs / Public Charger:</span>
              <span className="font-mono text-blue-900">{params.targetEvsPerCharger}:1</span>
            </div>
            <input
              type="range"
              min={10}
              max={50}
              step={1}
              value={params.targetEvsPerCharger}
              onChange={(e) => setParams({ ...params, targetEvsPerCharger: parseInt(e.target.value, 10) })}
              className="w-full mt-2 accent-blue-900 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 block mt-1">NITI Aayog / CEA recommendation: 20-25:1</span>
          </div>

          {/* DC Fast Charger Mix */}
          <div className="bg-slate-50 p-3 rounded border border-slate-200">
            <div className="flex justify-between font-bold text-slate-800">
              <span>DC Fast Charger Mix:</span>
              <span className="font-mono text-blue-900">{params.dcFastMixPercent}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={60}
              step={5}
              value={params.dcFastMixPercent}
              onChange={(e) => setParams({ ...params, dcFastMixPercent: parseInt(e.target.value, 10) })}
              className="w-full mt-2 accent-blue-900 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 block mt-1">Balance ({100 - params.dcFastMixPercent}%) destination AC</span>
          </div>

          {/* Average Blended CapEx */}
          <div className="bg-slate-50 p-3 rounded border border-slate-200">
            <div className="flex justify-between font-bold text-slate-800">
              <span>Avg Hardware CapEx:</span>
              <span className="font-mono text-blue-900">₹{params.capexPerChargerAvgInrLakhs} Lakhs</span>
            </div>
            <input
              type="range"
              min={4}
              max={15}
              step={0.5}
              value={params.capexPerChargerAvgInrLakhs}
              onChange={(e) => setParams({ ...params, capexPerChargerAvgInrLakhs: parseFloat(e.target.value) })}
              className="w-full mt-2 accent-blue-900 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 block mt-1">Includes DC 60kW, AC 22kW blended</span>
          </div>
        </div>
      </div>

      {/* Forecasting Data Table */}
      <div className="bg-white border border-slate-300 rounded shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              1-Year, 3-Year, and 5-Year Horizon Scenarios (2025 to 2030)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Projected outcomes based on the current active simulation inputs.
            </p>
          </div>
          <span className="text-xs font-mono bg-blue-100 text-blue-900 px-2 py-0.5 rounded font-bold">
            Horizon: 2025–2030
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
                <th className="py-2.5 px-4">Year</th>
                <th className="py-2.5 px-4 text-right">Projected EV Stock</th>
                <th className="py-2.5 px-4 text-right">Target Public Chargers</th>
                <th className="py-2.5 px-4 text-right">Existing Baseline Pace</th>
                <th className="py-2.5 px-4 text-right">Net Infrastructure Gap</th>
                <th className="py-2.5 px-4 text-right">Peak Grid Load (MW)</th>
                <th className="py-2.5 px-4 text-right">Annual Energy (GWh)</th>
                <th className="py-2.5 px-4 text-right">Estimated CapEx (Crores)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {scenarios.map((sc) => (
                <tr key={sc.year} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900 text-sm">
                    {sc.year}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-blue-950">
                    {(sc.evStockProjected / 100000).toFixed(2)} Lakh
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-emerald-800">
                    {sc.chargersNeededTarget.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-slate-600">
                    {sc.chargersProjectedExisting.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-red-700">
                    +{sc.gapChargers.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold text-slate-800">
                    {sc.gridDemandMw.toLocaleString('en-IN')} MW
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-slate-700">
                    {sc.annualEnergyRequirementGwh.toLocaleString('en-IN')} GWh
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-purple-900">
                    ₹{sc.estimatedInvestmentCrores.toLocaleString('en-IN')} Cr
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Disclaimer on Predictions */}
      <div className="bg-slate-50 border border-slate-300 rounded p-3 text-xs text-slate-600 flex items-start space-x-2">
        <Info className="w-4 h-4 text-blue-700 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-slate-800">Methodology & Scenario Calculator Boundary:</span>
          <p className="mt-0.5">
            These scenario results are mathematical calculators driven by user-adjusted assumptions and verified VAHAN baseline data, 
            rather than deterministic macroeconomic predictions. They provide indicative planning benchmarks for urban planners and state DISCOMs.
          </p>
        </div>
      </div>
    </div>
  );
};
