import React from 'react';
import { ShieldCheck, Globe, ExternalLink, Info } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a182d] text-slate-300 text-xs border-t-2 border-amber-500 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-6 border-b border-slate-800">
          {/* Identity & Legal Disclaimer */}
          <div className="md:col-span-2 space-y-2">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-white text-sm tracking-wide">EV INFRA MAP INDIA</span>
              <span className="bg-blue-900 text-blue-200 text-[10px] px-1.5 py-0.2 rounded font-mono">v4.2 PROD</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              An independent, data-driven national electric vehicle infrastructure intelligence and analytics platform. 
              Designed following the information architecture conventions of official Indian government public dashboards 
              (VAHAN, Parivahan, BEE India, and EV Yatra).
            </p>
            <div className="text-[10px] text-amber-400/90 font-medium pt-1">
              * Independent platform. Does not claim official executive authority unless formally authorized by respective nodal ministries.
            </div>
          </div>

          {/* Reference Registries */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-2">Connected Registries</h4>
            <ul className="space-y-1.5 text-[11px] text-slate-400">
              <li>
                <a href="https://analytics.parivahan.gov.in/analytics/publicdashboard/vahan?lang=en" target="_blank" rel="noreferrer" className="hover:text-amber-400 flex items-center space-x-1">
                  <span>VAHAN 4.0 Public Dashboard</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a href="https://www.beeindia.gov.in/" target="_blank" rel="noreferrer" className="hover:text-amber-400 flex items-center space-x-1">
                  <span>Bureau of Energy Efficiency</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a href="https://evyatra.beeindia.gov.in/" target="_blank" rel="noreferrer" className="hover:text-amber-400 flex items-center space-x-1">
                  <span>EV Yatra Portal (MoP)</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a href="https://overpass-api.de/" target="_blank" rel="noreferrer" className="hover:text-amber-400 flex items-center space-x-1">
                  <span>OpenStreetMap Overpass API</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a href="https://data.gov.in/" target="_blank" rel="noreferrer" className="hover:text-amber-400 flex items-center space-x-1">
                  <span>Open Government Data (data.gov.in)</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Standards & Technical Compliance */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-2">Technical Standards</h4>
            <ul className="space-y-1.5 text-[11px] text-slate-400">
              <li>CEA (Technical Standards) Regs 2019</li>
              <li>IS 17017 / IEC 61851 EV Supply Norms</li>
              <li>Bharat AC-001 & DC-001 Protocol</li>
              <li>WGS-84 Geospatial Reference Datum</li>
              <li>PM E-DRIVE Public Charging Scheme</li>
              <li>GIGW (Govt of India Web Guidelines)</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Tricolor Accent */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
          <div>
            &copy; 2026 EV Infra Map India. Data harmonized under Open Data policies. All rights reserved.
          </div>
          <div className="flex items-center space-x-4">
            <span>Server Response: 200 OK</span>
            <span>•</span>
            <span>Geodetic Datum: WGS 84</span>
            <span>•</span>
            <span className="text-slate-400">Last Registry Audit: Oct 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
