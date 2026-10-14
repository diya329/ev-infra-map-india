import React, { useState } from 'react';
import { 
  DEFAULT_COST_PARAMETERS, 
  StationBudgetConfig, 
  calculateStationBudget, 
  BudgetEstimationResult 
} from '../services/budgetService';
import { 
  Calculator, 
  DollarSign, 
  Zap, 
  TrendingUp, 
  FileSpreadsheet, 
  Info,
  CheckCircle2,
  Sliders
} from 'lucide-react';

export const BudgetCalculatorView: React.FC = () => {
  const [config, setConfig] = useState<StationBudgetConfig>({
    acSlowCount: 2,
    acFastCount: 2,
    dcFast60kWCount: 2,
    dcUltraFast120kWCount: 1,
    needsDedicatedTransformer: true,
    needsCivilWorks: true,
    yearsOfOperation: 10,
    subsidyPercentage: 30, // 30% under PM E-DRIVE guidelines
    expectedDailyUtilizationHours: 5,
    commercialTariffInrPerKwh: 17.5,
    powerCostInrPerKwh: 8.5
  });

  const budget: BudgetEstimationResult = calculateStationBudget(config);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-300 rounded shadow-xs p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded">
              CapEx & OpEx Financial Planning Model
            </span>
            <span className="text-xs text-slate-500">PM E-DRIVE & Discom Commercial Benchmark</span>
          </div>
          <h2 className="text-xl font-black text-[#0f2444] mt-1">
            EV Charging Hub Capital Expenditure & Financial Viability Calculator
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Detailed costing engine covering hardware procurement, civil foundations, dedicated transformers, subsidies, and ROI payback.
          </p>
        </div>
      </div>

      {/* Main Grid: Inputs vs Output Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Configurable Inputs */}
        <div className="lg:col-span-2 space-y-4">
          {/* Charger Equipment Counts */}
          <div className="bg-white border border-slate-300 rounded p-4 shadow-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 pb-2 border-b border-slate-200">
              1. Charger Hardware Quantity & Power Mix
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 text-xs">
              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-bold text-slate-900 block">AC Slow / Wallbox (3.3 kW)</span>
                    <span className="text-[10px] text-slate-500">Est. ₹45,000 / unit</span>
                  </div>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={config.acSlowCount}
                    onChange={(e) => setConfig({ ...config, acSlowCount: Math.max(0, parseInt(e.target.value, 10) || 0) })}
                    className="w-16 p-1.5 border border-slate-300 rounded text-right font-mono font-bold"
                  />
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-bold text-slate-900 block">AC Fast Type 2 (22 kW)</span>
                    <span className="text-[10px] text-slate-500">Est. ₹1,25,000 / unit</span>
                  </div>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={config.acFastCount}
                    onChange={(e) => setConfig({ ...config, acFastCount: Math.max(0, parseInt(e.target.value, 10) || 0) })}
                    className="w-16 p-1.5 border border-slate-300 rounded text-right font-mono font-bold"
                  />
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-bold text-slate-900 block">DC Fast CCS-2 (60 kW)</span>
                    <span className="text-[10px] text-slate-500">Est. ₹9,50,000 / unit</span>
                  </div>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={config.dcFast60kWCount}
                    onChange={(e) => setConfig({ ...config, dcFast60kWCount: Math.max(0, parseInt(e.target.value, 10) || 0) })}
                    className="w-16 p-1.5 border border-slate-300 rounded text-right font-mono font-bold"
                  />
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-bold text-slate-900 block">DC Ultra-Fast CCS-2 (120 kW)</span>
                    <span className="text-[10px] text-slate-500">Est. ₹22,00,000 / unit</span>
                  </div>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    value={config.dcUltraFast120kWCount}
                    onChange={(e) => setConfig({ ...config, dcUltraFast120kWCount: Math.max(0, parseInt(e.target.value, 10) || 0) })}
                    className="w-16 p-1.5 border border-slate-300 rounded text-right font-mono font-bold"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Infrastructure & Commercial Assumptions */}
          <div className="bg-white border border-slate-300 rounded p-4 shadow-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 pb-2 border-b border-slate-200">
              2. Grid, Civil & Commercial Operational Parameters
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 text-xs">
              <div className="space-y-3">
                <label className="flex items-center space-x-2 text-slate-800 font-medium">
                  <input
                    type="checkbox"
                    checked={config.needsDedicatedTransformer}
                    onChange={(e) => setConfig({ ...config, needsDedicatedTransformer: e.target.checked })}
                    className="rounded text-blue-900 focus:ring-blue-800"
                  />
                  <span>Dedicated 250kVA Transformer & HT Metering (~₹4.5 Lakhs)</span>
                </label>

                <label className="flex items-center space-x-2 text-slate-800 font-medium">
                  <input
                    type="checkbox"
                    checked={config.needsCivilWorks}
                    onChange={(e) => setConfig({ ...config, needsCivilWorks: e.target.checked })}
                    className="rounded text-blue-900 focus:ring-blue-800"
                  />
                  <span>Civil Works, Canopy, Earthing & Safety Bollards (~₹2.2 Lakhs)</span>
                </label>

                <div>
                  <div className="flex justify-between font-medium text-slate-700">
                    <span>Capital Subsidy (PM E-DRIVE / State):</span>
                    <span className="font-mono font-bold text-emerald-800">{config.subsidyPercentage}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={50}
                    step={5}
                    value={config.subsidyPercentage}
                    onChange={(e) => setConfig({ ...config, subsidyPercentage: parseInt(e.target.value, 10) })}
                    className="w-full mt-1 accent-emerald-700 cursor-pointer"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between font-medium text-slate-700">
                    <span>Expected Daily Utilization:</span>
                    <span className="font-mono font-bold text-blue-900">{config.expectedDailyUtilizationHours} Hours / Day</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={14}
                    step={0.5}
                    value={config.expectedDailyUtilizationHours}
                    onChange={(e) => setConfig({ ...config, expectedDailyUtilizationHours: parseFloat(e.target.value) })}
                    className="w-full mt-1 accent-blue-900 cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-slate-500 block text-[10px]">Charging Tariff (₹/kWh)</span>
                    <input
                      type="number"
                      step={0.5}
                      value={config.commercialTariffInrPerKwh}
                      onChange={(e) => setConfig({ ...config, commercialTariffInrPerKwh: parseFloat(e.target.value) || 0 })}
                      className="w-full p-1.5 border border-slate-300 rounded font-mono font-bold text-right"
                    />
                  </div>

                  <div>
                    <span className="text-slate-500 block text-[10px]">DISCOM Power Cost (₹/kWh)</span>
                    <input
                      type="number"
                      step={0.5}
                      value={config.powerCostInrPerKwh}
                      onChange={(e) => setConfig({ ...config, powerCostInrPerKwh: parseFloat(e.target.value) || 0 })}
                      className="w-full p-1.5 border border-slate-300 rounded font-mono font-bold text-right"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Financial Results Summary */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-[#0f2444] text-white border border-[#0a182d] rounded shadow-md p-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300 pb-2 border-b border-blue-900">
              Executive Investment & ROI Summary
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-baseline">
                <span className="text-slate-300">Gross Hardware CapEx:</span>
                <span className="font-mono text-white font-bold">
                  ₹{(budget.hardwareCapexInr / 100000).toFixed(2)} Lakhs
                </span>
              </div>

              <div className="flex justify-between items-baseline">
                <span className="text-slate-300">Civil & Grid Connection:</span>
                <span className="font-mono text-white font-bold">
                  ₹{(budget.gridAndCivilCapexInr / 100000).toFixed(2)} Lakhs
                </span>
              </div>

              <div className="flex justify-between items-baseline text-emerald-400 font-medium">
                <span>Subsidy Offset (PM E-DRIVE):</span>
                <span className="font-mono font-bold">
                  - ₹{(budget.subsidyOffsetInr / 100000).toFixed(2)} Lakhs
                </span>
              </div>

              <div className="pt-2 border-t border-blue-900 flex justify-between items-baseline">
                <span className="font-bold text-amber-300">Net Project CapEx:</span>
                <span className="font-mono text-lg font-black text-white">
                  ₹{(budget.netCapexInr / 100000).toFixed(2)} Lakhs
                </span>
              </div>

              <div className="flex justify-between items-baseline text-slate-300">
                <span>Annual OpEx (Maint + Lease):</span>
                <span className="font-mono font-semibold text-white">
                  ₹{(budget.annualOpexInr / 100000).toFixed(2)} L/yr
                </span>
              </div>

              <div className="pt-2 border-t border-blue-900 flex justify-between items-baseline">
                <span className="text-slate-300">Est. Annual Gross Revenue:</span>
                <span className="font-mono text-white font-bold">
                  ₹{(budget.estimatedAnnualGrossRevenueInr / 100000).toFixed(2)} Lakhs
                </span>
              </div>

              <div className="flex justify-between items-baseline">
                <span className="text-emerald-400 font-semibold">Est. Annual Net Margin:</span>
                <span className="font-mono text-emerald-300 font-bold">
                  ₹{(budget.estimatedAnnualGrossMarginInr / 100000).toFixed(2)} Lakhs
                </span>
              </div>

              <div className="bg-blue-900/80 p-3 rounded border border-blue-700 flex items-center justify-between mt-3">
                <span className="text-xs font-bold text-amber-300">Estimated Payback Period:</span>
                <span className="text-lg font-black font-mono text-white">
                  {budget.estimatedPaybackYears < 50 ? `${budget.estimatedPaybackYears} Years` : 'Unviable'}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-300 rounded p-3 text-[11px] text-slate-600">
            <span className="font-bold text-slate-800 block">Pricing Assumptions Notice:</span>
            Equipment benchmarks reflect current Indian market averages (Bharat EV, Delta, ABB, Servotech quotes) and are labeled as indicative planning estimates.
          </div>
        </div>
      </div>
    </div>
  );
};
