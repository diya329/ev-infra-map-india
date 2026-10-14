import React, { useState, useEffect } from 'react';
import { ShieldCheck, Activity, Globe, Clock, FileSpreadsheet, Eye } from 'lucide-react';

interface HeaderProps {
  fontSizeLevel: number;
  onFontSizeChange: (level: number) => void;
  isHighContrast: boolean;
  onToggleHighContrast: () => void;
  totalStationsCount: number;
  totalEvsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  fontSizeLevel,
  onFontSizeChange,
  isHighContrast,
  onToggleHighContrast,
  totalStationsCount,
  totalEvsCount
}) => {
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      setIstTime(now.toLocaleString('en-IN', options) + ' IST');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="border-b border-slate-300 bg-white">
      {/* Topmost National Portal Utility Bar */}
      <div className="bg-[#0f2444] text-slate-200 text-xs px-4 py-1.5 flex flex-wrap justify-between items-center border-b border-[#0a182d]">
        <div className="flex items-center space-x-3 text-[11px] font-medium tracking-wide">
          <span className="text-amber-400 font-semibold">भारत सरकार</span>
          <span className="text-slate-400">|</span>
          <span className="text-slate-200">Government of India</span>
          <span className="text-slate-400">|</span>
          <span className="bg-blue-900/80 text-blue-200 px-2 py-0.5 rounded text-[10px] border border-blue-700 font-normal">
            Independent Infrastructure Analytics Platform
          </span>
        </div>

        <div className="flex items-center space-x-4 text-[11px]">
          <div className="hidden md:flex items-center space-x-1.5 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-mono">{istTime || 'Loading IST...'}</span>
          </div>

          <div className="flex items-center space-x-2 border-l border-slate-700 pl-3">
            <span className="text-slate-400 text-[10px]">Text Size:</span>
            <button
              onClick={() => onFontSizeChange(Math.max(-1, fontSizeLevel - 1))}
              className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${fontSizeLevel === -1 ? 'bg-amber-500 text-slate-900' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}
              title="Decrease Font Size"
            >
              A-
            </button>
            <button
              onClick={() => onFontSizeChange(0)}
              className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${fontSizeLevel === 0 ? 'bg-amber-500 text-slate-900' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}
              title="Standard Font Size"
            >
              A
            </button>
            <button
              onClick={() => onFontSizeChange(Math.min(2, fontSizeLevel + 1))}
              className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${fontSizeLevel > 0 ? 'bg-amber-500 text-slate-900' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}
              title="Increase Font Size"
            >
              A+
            </button>
          </div>

          <div className="flex items-center space-x-2 border-l border-slate-700 pl-3">
            <button
              onClick={onToggleHighContrast}
              className={`flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] ${isHighContrast ? 'bg-yellow-400 text-black font-bold' : 'text-slate-300 hover:text-white'}`}
            >
              <Eye className="w-3 h-3" />
              <span>{isHighContrast ? 'Standard Mode' : 'High Contrast'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tricolor Subtle Accent Line (Indian Portal Trademark) */}
      <div className="h-1 w-full flex">
        <div className="w-1/3 bg-[#FF9933]"></div>
        <div className="w-1/3 bg-[#FFFFFF] border-y border-slate-200"></div>
        <div className="w-1/3 bg-[#138808]"></div>
      </div>

      {/* Main Identity Banner */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          {/* Official Seal / National Chakra Geometry SVG */}
          <div className="w-12 h-12 flex-shrink-0 rounded-full border-2 border-[#1e3a8a] flex items-center justify-center bg-blue-50/50 shadow-xs">
            <svg viewBox="0 0 100 100" className="w-10 h-10 text-[#1e3a8a]">
              <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="3" />
              <circle cx="50" cy="50" r="10" fill="currentColor" />
              {[...Array(24)].map((_, i) => {
                const angle = (i * 360) / 24;
                const rad = (angle * Math.PI) / 180;
                const x2 = 50 + 44 * Math.cos(rad);
                const y2 = 50 + 44 * Math.sin(rad);
                return (
                  <line
                    key={i}
                    x1="50"
                    y1="50"
                    x2={x2}
                    y2={y2}
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                );
              })}
            </svg>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-blue-900 bg-blue-100/80 px-2 py-0.5 rounded">
                BEE & VAHAN Integrated Registry
              </span>
              <span className="text-[10px] text-slate-500 font-medium">Ref: MoP / MoRTH Standards</span>
            </div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-[#0f2444] leading-tight flex items-baseline gap-2">
              <span>EV INFRA MAP INDIA</span>
              <span className="text-xs font-semibold text-slate-600 hidden sm:inline">
                | राष्ट्रीय ईवी अवसंरचना सूचना मंच
              </span>
            </h1>
            <p className="text-xs text-slate-600 font-normal mt-0.5">
              Comprehensive National Electric Vehicle Infrastructure & Registration Intelligence System
            </p>
          </div>
        </div>

        {/* National Benchmark Metrics Cards */}
        <div className="flex items-center space-x-3 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <div className="bg-slate-50 border border-slate-200 rounded px-3 py-1.5 flex flex-col min-w-[125px]">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Mapped Stations</span>
            <div className="flex items-baseline space-x-1">
              <span className="text-base font-bold text-slate-900 font-mono">
                {totalStationsCount.toLocaleString('en-IN')}
              </span>
              <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-1 rounded">OSM+BEE</span>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded px-3 py-1.5 flex flex-col min-w-[135px]">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">VAHAN Registered EVs</span>
            <div className="flex items-baseline space-x-1">
              <span className="text-base font-bold text-blue-900 font-mono">
                {totalEvsCount >= 100000 ? `${(totalEvsCount / 100000).toFixed(2)} Lakh` : totalEvsCount.toLocaleString('en-IN')}
              </span>
              <span className="text-[10px] text-blue-700 font-semibold bg-blue-50 px-1 rounded">2019-2025</span>
            </div>
          </div>

          <div className="bg-emerald-50/60 border border-emerald-200 rounded px-3 py-1.5 flex flex-col min-w-[130px]">
            <span className="text-[10px] uppercase tracking-wider text-emerald-800 font-semibold flex items-center space-x-1">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              <span>Registry Status</span>
            </span>
            <span className="text-xs font-bold text-emerald-900 mt-0.5">
              Live Verified Feeds
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
