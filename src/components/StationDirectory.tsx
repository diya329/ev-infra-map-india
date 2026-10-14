import React, { useState } from 'react';
import { EVStation } from '../types';
import { 
  Search, 
  MapPin, 
  Download, 
  ArrowUpDown, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle,
  Filter,
  Zap,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface StationDirectoryProps {
  stations: EVStation[];
  onViewOnMap: (station: EVStation) => void;
}

export const StationDirectory: React.FC<StationDirectoryProps> = ({
  stations,
  onViewOnMap
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState<string>('ALL');
  const [selectedOperator, setSelectedOperator] = useState<string>('ALL');
  const [selectedSource, setSelectedSource] = useState<string>('ALL');
  const [sortField, setSortField] = useState<'name' | 'state' | 'power' | 'quality'>('state');
  const [sortAsc, setSortAsc] = useState(true);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 15;

  const uniqueStates = Array.from(new Set(stations.map(s => s.state))).sort();
  const uniqueOperators = Array.from(new Set(stations.map(s => s.operator))).sort();

  // Filter
  const filtered = stations.filter(s => {
    if (selectedState !== 'ALL' && s.state !== selectedState) return false;
    if (selectedOperator !== 'ALL' && s.operator !== selectedOperator) return false;
    if (selectedSource !== 'ALL' && s.source !== selectedSource) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = s.name.toLowerCase().includes(q);
      const matchCity = s.city.toLowerCase().includes(q);
      const matchAddress = s.address.toLowerCase().includes(q);
      const matchOp = s.operator.toLowerCase().includes(q);
      if (!matchName && !matchCity && !matchAddress && !matchOp) return false;
    }
    return true;
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    let comp = 0;
    if (sortField === 'name') comp = a.name.localeCompare(b.name);
    else if (sortField === 'state') comp = a.state.localeCompare(b.state) || a.city.localeCompare(b.city);
    else if (sortField === 'power') comp = a.totalPowerKw - b.totalPowerKw;
    else if (sortField === 'quality') comp = a.dataQuality.localeCompare(b.dataQuality);
    return sortAsc ? comp : -comp;
  });

  // Paginated records
  const totalPages = Math.ceil(sorted.length / pageSize) || 1;
  const paginated = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = (field: 'name' | 'state' | 'power' | 'quality') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Source Record ID,Station Name,Operator,Address,City,District,State,Latitude,Longitude,Power (kW),Connectors,Access Type,Source,Data Quality,Last Retrieved\n';
    sorted.forEach(s => {
      const connStr = s.connectors.map(c => `${c.count}x ${c.type} (${c.powerKw}kW)`).join('; ');
      csvContent += `"${s.sourceRecordId}","${s.name}","${s.operator}","${s.address}","${s.city}","${s.district}","${s.state}",${s.latitude},${s.longitude},${s.totalPowerKw},"${connStr}","${s.accessType}","${s.source}","${s.dataQuality}","${s.lastRetrieved}"\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `BEE_EV_Charging_Station_Directory_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-5">
      {/* Directory Header Banner */}
      <div className="bg-white border border-slate-300 rounded shadow-xs p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded">
              BEE & EV YATRA Official Roster
            </span>
            <span className="text-xs text-slate-500">Bureau of Energy Efficiency, Ministry of Power</span>
          </div>
          <h2 className="text-xl font-black text-[#0f2444] mt-1">
            National Public EV Charging Station Directory & Inventory
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Synchronized station catalog with verified geographic coordinates, operator metadata, and connector inventory.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center space-x-1.5 px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-300 text-slate-700 rounded text-xs font-semibold shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-blue-700" />
            <span>Export Filtered CSV ({sorted.length})</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-300 rounded p-3 shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="relative flex-grow max-w-sm">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          <input
            type="text"
            placeholder="Search directory by name, city, address, or operator..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded text-xs text-slate-900 focus:outline-hidden focus:ring-1 focus:ring-blue-800"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedState}
            onChange={(e) => {
              setSelectedState(e.target.value);
              setCurrentPage(1);
            }}
            className="px-2 py-1.5 bg-slate-50 border border-slate-300 rounded font-medium text-xs text-slate-800"
          >
            <option value="ALL">All States / UTs ({stations.length})</option>
            {uniqueStates.map(st => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>

          <select
            value={selectedOperator}
            onChange={(e) => {
              setSelectedOperator(e.target.value);
              setCurrentPage(1);
            }}
            className="px-2 py-1.5 bg-slate-50 border border-slate-300 rounded font-medium text-xs text-slate-800"
          >
            <option value="ALL">All Operators</option>
            {uniqueOperators.map(op => (
              <option key={op} value={op}>{op}</option>
            ))}
          </select>

          <select
            value={selectedSource}
            onChange={(e) => {
              setSelectedSource(e.target.value);
              setCurrentPage(1);
            }}
            className="px-2 py-1.5 bg-slate-50 border border-slate-300 rounded font-medium text-xs text-slate-800"
          >
            <option value="ALL">All Registries</option>
            <option value="BEE_PUBLIC_REGISTER">BEE Public Register</option>
            <option value="EV_YATRA">EV Yatra (MoP)</option>
            <option value="OPENSTREETMAP">OpenStreetMap (OSM)</option>
          </select>
        </div>
      </div>

      {/* Directory Table */}
      <div className="bg-white border border-slate-300 rounded shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
                <th className="py-2.5 px-3">
                  <button onClick={() => handleSort('name')} className="flex items-center space-x-1 hover:text-blue-900">
                    <span>Station Details</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 px-3">Operator</th>
                <th className="py-2.5 px-3">
                  <button onClick={() => handleSort('state')} className="flex items-center space-x-1 hover:text-blue-900">
                    <span>Location & State</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 px-3">GPS Coordinates</th>
                <th className="py-2.5 px-3">Connectors</th>
                <th className="py-2.5 px-3 text-right">
                  <button onClick={() => handleSort('power')} className="flex items-center space-x-1 hover:text-blue-900 ml-auto">
                    <span>Power (kW)</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 px-3">Registry Source</th>
                <th className="py-2.5 px-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-500">
                    No matching charging stations found for the selected filters.
                  </td>
                </tr>
              ) : (
                paginated.map((st) => (
                  <tr key={st.id} className="hover:bg-slate-50 transition-colors">
                    {/* Station Name & ID */}
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-slate-900">{st.name}</div>
                      <span className="text-[10px] font-mono text-slate-500 block">{st.sourceRecordId}</span>
                    </td>

                    {/* Operator */}
                    <td className="py-2.5 px-3 font-medium text-slate-800">
                      {st.operator}
                    </td>

                    {/* Location & State */}
                    <td className="py-2.5 px-3">
                      <span className="font-semibold text-slate-900">{st.city}</span>
                      <span className="text-slate-500 block text-[11px]">{st.state}</span>
                    </td>

                    {/* Coordinates */}
                    <td className="py-2.5 px-3 font-mono text-[11px] text-slate-700">
                      {st.latitude.toFixed(4)}, {st.longitude.toFixed(4)}
                      <span className="text-[9px] text-slate-400 block font-sans">
                        {st.coordinateProvenance.replace(/_/g, ' ')}
                      </span>
                    </td>

                    {/* Connectors */}
                    <td className="py-2.5 px-3">
                      <div className="flex flex-wrap gap-1">
                        {st.connectors.map((c, i) => (
                          <span key={i} className="bg-slate-100 border border-slate-300 px-1.5 py-0.5 rounded text-[10px] text-slate-700">
                            {c.count}x {c.type}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Power */}
                    <td className="py-2.5 px-3 text-right font-mono font-bold text-blue-900">
                      {st.totalPowerKw} kW
                    </td>

                    {/* Registry */}
                    <td className="py-2.5 px-3">
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-800 border border-slate-200">
                        {st.source.replace('_', ' ')}
                      </span>
                    </td>

                    {/* Map Action */}
                    <td className="py-2.5 px-3 text-center">
                      <button
                        onClick={() => onViewOnMap(st)}
                        className="inline-flex items-center space-x-1 px-2.5 py-1 bg-blue-50 hover:bg-blue-100 border border-blue-300 text-blue-800 rounded font-semibold text-[11px] transition-colors"
                        title="View on Interactive Map"
                      >
                        <MapPin className="w-3 h-3 text-blue-700" />
                        <span>Map</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="bg-slate-50 px-4 py-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <span className="text-slate-600">
            Showing <strong className="text-slate-900">{sorted.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}</strong> to{' '}
            <strong className="text-slate-900">{Math.min(currentPage * pageSize, sorted.length)}</strong> of{' '}
            <strong className="text-slate-900">{sorted.length}</strong> stations
          </span>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40"
              title="Previous Page"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            <span className="px-3 py-1 font-semibold text-slate-700">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40"
              title="Next Page"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
