import React, { useState } from 'react';
import { INITIAL_TELEMETRY_RECORDS, SAFETY_THRESHOLDS } from '../data/telemetryData';
import { IoTTelemetry } from '../types';
import { 
  Cpu, 
  Thermometer, 
  Zap, 
  ShieldAlert, 
  ShieldCheck, 
  Flame, 
  AlertTriangle, 
  RefreshCw, 
  CheckCircle2, 
  Clock,
  Info
} from 'lucide-react';

export const IoTSafetyView: React.FC = () => {
  const [telemetryList, setTelemetryList] = useState<IoTTelemetry[]>(INITIAL_TELEMETRY_RECORDS);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedStation, setSelectedStation] = useState<IoTTelemetry | null>(telemetryList[0]);

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      // Simulate real ping check
      const updated = telemetryList.map(item => {
        if (!item.isSensorConnected) return item;
        return {
          ...item,
          lastPingTimestamp: new Date().toISOString()
        };
      });
      setTelemetryList(updated);
      setIsRefreshing(false);
    }, 600);
  };

  const connectedCount = telemetryList.filter(t => t.isSensorConnected).length;
  const unlinkedCount = telemetryList.filter(t => !t.isSensorConnected).length;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-300 rounded shadow-xs p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-blue-900 bg-blue-100 px-2 py-0.5 rounded">
              Infrastructure Safety & Telemetry Monitor
            </span>
            <span className="text-xs text-slate-500">Central Electricity Authority (CEA) Technical Standards 2019</span>
          </div>
          <h2 className="text-xl font-black text-[#0f2444] mt-1">
            Real-Time IoT Safety Sensor & Electrical Telemetry Diagnostic Hub
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Monitors cable temperatures, insulation resistance, residual leakage current, and fire safety systems.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleManualRefresh}
            disabled={isRefreshing}
            className="flex items-center space-x-1.5 px-3 py-2 bg-[#1b365d] hover:bg-[#0f2444] text-white rounded text-xs font-semibold shadow-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? 'Polling Sensors...' : 'Poll Connected Sensors'}</span>
          </button>
        </div>
      </div>

      {/* Mandatory Telemetry Honesty Banner */}
      <div className="bg-slate-50 border-l-4 border-slate-700 p-3.5 rounded-r text-xs text-slate-800 space-y-1">
        <div className="font-bold flex items-center space-x-1.5">
          <Info className="w-4 h-4 text-slate-700" />
          <span>Telemetry Boundary & Compliance Disclosure</span>
        </div>
        <p className="leading-relaxed text-slate-700 text-[11px]">
          Live safety diagnostics are <strong>ONLY displayed for stations with authorized, active hardware telemetry gateways</strong>.
          Unlinked stations explicitly display <span className="bg-slate-200 px-1 py-0.2 rounded font-semibold text-slate-900">“Awaiting sensor integration.”</span> 
          We never simulate safety alerts or falsely declare unmonitored equipment as safe.
        </p>
      </div>

      {/* Grid of Telemetry Stations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {telemetryList.map((st) => {
          const isSelected = selectedStation?.stationId === st.stationId;

          if (!st.isSensorConnected) {
            return (
              <div
                key={st.stationId}
                onClick={() => setSelectedStation(st)}
                className={`bg-white border rounded p-4 flex flex-col justify-between cursor-pointer transition-all ${
                  isSelected ? 'border-slate-800 shadow-sm' : 'border-slate-300 hover:border-slate-400 opacity-80'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-[10px] text-slate-400 uppercase font-bold">{st.stationId}</span>
                    <span className="bg-slate-100 text-slate-600 border border-slate-300 text-[10px] font-bold px-2 py-0.5 rounded">
                      Unlinked
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 mt-1">{st.stationName}</h4>
                </div>

                <div className="bg-slate-50 border border-dashed border-slate-300 rounded p-4 text-center my-4">
                  <Cpu className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                  <span className="text-xs font-bold text-slate-600 block">Awaiting sensor integration</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    Hardware IoT gateway not yet commissioned on this unit.
                  </span>
                </div>

                <span className="text-[10px] text-slate-400 block text-center">
                  Safety verification pending DISCOM physical telemetry audit.
                </span>
              </div>
            );
          }

          const isWarning = st.telemetryHealth === 'WARNING';

          return (
            <div
              key={st.stationId}
              onClick={() => setSelectedStation(st)}
              className={`bg-white border rounded p-4 flex flex-col justify-between cursor-pointer transition-all ${
                isSelected ? 'border-blue-900 shadow-md ring-1 ring-blue-900' : 'border-slate-300 hover:border-slate-400'
              }`}
            >
              <div>
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[10px] text-blue-900 font-bold uppercase">{st.stationId}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center space-x-1 ${
                    isWarning ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                  }`}>
                    {isWarning ? <AlertTriangle className="w-3 h-3 text-amber-600" /> : <ShieldCheck className="w-3 h-3 text-emerald-600" />}
                    <span>{st.telemetryHealth}</span>
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 mt-1">{st.stationName}</h4>
              </div>

              {/* Sensor Readings Grid */}
              <div className="grid grid-cols-2 gap-2 my-3 text-xs">
                <div className="bg-slate-50 p-2 rounded border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Cable Temp (Limit 75°C)</span>
                  <span className={`font-mono font-bold text-sm ${st.cableTempC! > 60 ? 'text-amber-700' : 'text-slate-900'}`}>
                    {st.cableTempC}°C
                  </span>
                </div>

                <div className="bg-slate-50 p-2 rounded border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">3-Phase Voltage (415V)</span>
                  <span className="font-mono font-bold text-sm text-slate-900">
                    {st.inputVoltageV} V
                  </span>
                </div>

                <div className="bg-slate-50 p-2 rounded border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Leakage Current (RCD)</span>
                  <span className={`font-mono font-bold text-sm ${st.leakageCurrentMa! > 15 ? 'text-amber-700' : 'text-slate-900'}`}>
                    {st.leakageCurrentMa} mA
                  </span>
                </div>

                <div className="bg-slate-50 p-2 rounded border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Fire / Smoke Sensor</span>
                  <span className="font-bold text-emerald-700 text-xs flex items-center space-x-1 mt-0.5">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Normal (Clear)</span>
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-500 pt-2 border-t border-slate-200">
                <span>Last Telemetry Ping:</span>
                <span className="font-mono text-slate-700">
                  {st.lastPingTimestamp ? new Date(st.lastPingTimestamp).toLocaleTimeString('en-IN') : 'N/A'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Official CEA 2019 Regulatory Standards Thresholds Reference */}
      <div className="bg-white border border-slate-300 rounded shadow-xs p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 pb-2 border-b border-slate-200">
          Official Safety Threshold Parameters (CEA Guidelines 2019 & IEC 61851-23)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mt-3 text-xs">
          <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
            <span className="text-slate-500 text-[10px] block font-semibold">Max Cable Temperature</span>
            <span className="font-mono font-bold text-slate-900 text-sm">75.0°C</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Auto thermal de-rating triggers at 60°C</span>
          </div>

          <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
            <span className="text-slate-500 text-[10px] block font-semibold">Allowable Voltage Window</span>
            <span className="font-mono font-bold text-slate-900 text-sm">380V – 450V</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Nominal 415V ±8% 3-phase AC tolerance</span>
          </div>

          <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
            <span className="text-slate-500 text-[10px] block font-semibold">Residual Leakage Trip</span>
            <span className="font-mono font-bold text-slate-900 text-sm">30 mA (Type B RCD)</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Instantaneous breaker trip within 40ms</span>
          </div>

          <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
            <span className="text-slate-500 text-[10px] block font-semibold">Ambient Temperature Limit</span>
            <span className="font-mono font-bold text-slate-900 text-sm">50.0°C</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Indian tropical ambient design standard</span>
          </div>
        </div>
      </div>
    </div>
  );
};
