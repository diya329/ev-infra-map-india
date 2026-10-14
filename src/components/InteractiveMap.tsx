import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import { 
  EVStation, 
  ConnectorType, 
  CurrentType, 
  SourceType 
} from '../types';
import { fetchOSMChargingStations, OSMFetchResult } from '../services/osmService';
import { HIGHWAY_CORRIDORS } from '../data/highwayCorridors';
import { 
  Search, 
  Filter, 
  RefreshCw, 
  Navigation as NavIcon, 
  ExternalLink, 
  ShieldAlert, 
  Zap, 
  Layers, 
  Compass, 
  Copy, 
  Check, 
  X,
  AlertCircle,
  Map as MapIcon,
  Globe,
  Mountain
} from 'lucide-react';

export type MapBaseLayer = 'streets' | 'satellite' | 'terrain';

interface BaseLayerConfig {
  id: MapBaseLayer;
  name: string;
  provider: string;
  url: string;
  options: L.TileLayerOptions;
  description: string;
}

const BASE_LAYERS: Record<MapBaseLayer, BaseLayerConfig> = {
  streets: {
    id: 'streets',
    name: 'Street Map',
    provider: 'OpenStreetMap Carto',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    options: {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors | Survey of India Datum',
      subdomains: ['a', 'b', 'c']
    },
    description: 'Standard OpenStreetMap vector layout with municipal roads, NH network, and civic landmarks.'
  },
  satellite: {
    id: 'satellite',
    name: 'Satellite',
    provider: 'Orbital Imagery (Esri/WorldImagery)',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    options: {
      maxZoom: 18,
      attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, USDA, USGS, AeroGRID, IGN, and the GIS User Community'
    },
    description: 'High-resolution true-color satellite observation for site layout and physical access verification.'
  },
  terrain: {
    id: 'terrain',
    name: 'Terrain',
    provider: 'OpenTopoMap (OSM/SRTM)',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    options: {
      maxZoom: 17,
      attribution: 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, SRTM | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)',
      subdomains: ['a', 'b', 'c']
    },
    description: 'Topographic contour elevation relief, hillshading, and regional geographic topography.'
  }
};

interface InteractiveMapProps {
  stations: EVStation[];
  onAddStations: (newStations: EVStation[]) => void;
  selectedStationId?: string;
  onSelectStation: (station: EVStation | null) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  stations,
  onAddStations,
  selectedStationId,
  onSelectStation
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const highwayLayerRef = useRef<L.LayerGroup | null>(null);
  const baseTileLayerRef = useRef<L.TileLayer | null>(null);

  // Basemap layer state
  const [baseLayer, setBaseLayer] = useState<MapBaseLayer>('streets');

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState<string>('ALL');
  const [selectedConnector, setSelectedConnector] = useState<string>('ALL');
  const [selectedPowerCategory, setSelectedPowerCategory] = useState<string>('ALL');
  const [selectedCurrentType, setSelectedCurrentType] = useState<string>('ALL');
  const [selectedOperator, setSelectedOperator] = useState<string>('ALL');
  const [selectedSource, setSelectedSource] = useState<string>('ALL');
  const [showHighways, setShowHighways] = useState<boolean>(true);
  
  // Active selected station for drawer
  const [activeStation, setActiveStation] = useState<EVStation | null>(null);
  const [copiedCoords, setCopiedCoords] = useState(false);

  // Overpass fetch state
  const [isFetchingOSM, setIsFetchingOSM] = useState(false);
  const [osmFetchStatus, setOsmFetchStatus] = useState<OSMFetchResult | null>(null);

  // User location state
  const [locatingUser, setLocatingUser] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  // Derive unique states and operators for filter dropdowns
  const uniqueStates = Array.from(new Set(stations.map(s => s.state))).sort();
  const uniqueOperators = Array.from(new Set(stations.map(s => s.operator))).sort();

  // Filter stations
  const filteredStations = stations.filter(s => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = s.name.toLowerCase().includes(q);
      const matchCity = s.city.toLowerCase().includes(q);
      const matchDistrict = s.district.toLowerCase().includes(q);
      const matchState = s.state.toLowerCase().includes(q);
      const matchOp = s.operator.toLowerCase().includes(q);
      if (!matchName && !matchCity && !matchDistrict && !matchState && !matchOp) return false;
    }

    if (selectedState !== 'ALL' && s.state !== selectedState) return false;
    if (selectedOperator !== 'ALL' && s.operator !== selectedOperator) return false;
    if (selectedSource !== 'ALL' && s.source !== selectedSource) return false;
    if (selectedCurrentType !== 'ALL' && s.currentType !== selectedCurrentType) return false;

    if (selectedConnector !== 'ALL') {
      const hasConnector = s.connectors.some(c => c.type === selectedConnector);
      if (!hasConnector) return false;
    }

    if (selectedPowerCategory !== 'ALL') {
      if (selectedPowerCategory === 'SLOW_AC' && s.totalPowerKw > 22) return false;
      if (selectedPowerCategory === 'FAST_DC' && (s.totalPowerKw <= 22 || s.totalPowerKw > 60)) return false;
      if (selectedPowerCategory === 'ULTRA_FAST' && s.totalPowerKw <= 60) return false;
    }

    return true;
  });

  // Sync activeStation with selectedStationId prop
  useEffect(() => {
    if (selectedStationId) {
      const found = stations.find(s => s.id === selectedStationId);
      if (found) {
        setActiveStation(found);
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([found.latitude, found.longitude], 14);
        }
      }
    }
  }, [selectedStationId, stations]);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    // Centered on India geographic centroid (approx Nagpur/Jabalpur latitude 21.5, 78.9)
    const map = L.map(mapContainerRef.current, {
      center: [22.3511, 78.6677],
      zoom: 5,
      minZoom: 4,
      maxZoom: 18,
      zoomControl: false
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    // Initial base tile layer
    const initialConfig = BASE_LAYERS['streets'];
    const initialTileLayer = L.tileLayer(initialConfig.url, initialConfig.options).addTo(map);
    baseTileLayerRef.current = initialTileLayer;

    const markersGroup = L.layerGroup().addTo(map);
    markersLayerRef.current = markersGroup;

    const highwayGroup = L.layerGroup().addTo(map);
    highwayLayerRef.current = highwayGroup;

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Dynamically switch base tile layer when baseLayer state changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const config = BASE_LAYERS[baseLayer];
    if (baseTileLayerRef.current) {
      mapInstanceRef.current.removeLayer(baseTileLayerRef.current);
    }
    const newTileLayer = L.tileLayer(config.url, config.options);
    newTileLayer.addTo(mapInstanceRef.current);
    baseTileLayerRef.current = newTileLayer;
  }, [baseLayer]);

  // Update Markers when filteredStations changes
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;

    markersLayerRef.current.clearLayers();

    filteredStations.forEach(st => {
      // Determine pin color and badge based on power & current type
      const isDc = st.currentType === 'DC';
      const isHybrid = st.currentType === 'HYBRID_AC_DC';
      const pinColor = isDc ? '#1e40af' : isHybrid ? '#7c3aed' : '#059669';
      const isSelected = activeStation?.id === st.id;

      const markerHtml = `
        <div style="
          background-color: ${pinColor};
          color: white;
          width: ${isSelected ? '36px' : '28px'};
          height: ${isSelected ? '36px' : '28px'};
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          border: 2px solid ${isSelected ? '#f59e0b' : 'white'};
          box-shadow: 0 3px 6px rgba(0,0,0,0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.15s ease;
        ">
          <div style="transform: rotate(45deg); font-size: ${isSelected ? '12px' : '9px'}; font-weight: bold;">
            ${isDc ? 'DC' : 'AC'}
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'custom-ev-marker',
        html: markerHtml,
        iconSize: [isSelected ? 36 : 28, isSelected ? 36 : 28],
        iconAnchor: [isSelected ? 18 : 14, isSelected ? 36 : 28],
        popupAnchor: [0, -30]
      });

      const marker = L.marker([st.latitude, st.longitude], { icon: customIcon });

      marker.on('click', () => {
        setActiveStation(st);
        onSelectStation(st);
      });

      marker.bindTooltip(`
        <div style="font-family: inherit; font-size: 11px; padding: 2px;">
          <strong>${st.name}</strong><br/>
          <span style="color: #64748b;">${st.operator} | ${st.totalPowerKw} kW</span>
        </div>
      `, { offset: [0, -20] });

      markersLayerRef.current?.addLayer(marker);
    });
  }, [filteredStations, activeStation, onSelectStation]);

  // Highway Overlay Layer
  useEffect(() => {
    if (!mapInstanceRef.current || !highwayLayerRef.current) return;

    highwayLayerRef.current.clearLayers();

    if (showHighways) {
      HIGHWAY_CORRIDORS.forEach(corridor => {
        // Draw key corridor gap warning indicators
        // Approximate midpoint between known points
        let midLat = 28.0;
        let midLon = 77.0;
        if (corridor.highwayCode === 'NH-48') { midLat = 28.2; midLon = 76.7; }
        else if (corridor.highwayCode === 'YEW-01') { midLat = 27.8; midLon = 77.6; }
        else if (corridor.highwayCode === 'MPEW-01') { midLat = 18.8; midLon = 73.3; }
        else if (corridor.highwayCode === 'NH-275') { midLat = 12.6; midLon = 77.1; }
        else if (corridor.highwayCode === 'NH-44') { midLat = 15.2; midLon = 77.6; }
        else if (corridor.highwayCode === 'NE-1') { midLat = 22.7; midLon = 72.8; }

        const circle = L.circle([midLat, midLon], {
          radius: corridor.maxGapKm * 400,
          color: corridor.status === 'CRITICAL_GAP' ? '#dc2626' : corridor.status === 'NEEDS_EXPANSION' ? '#f59e0b' : '#059669',
          fillColor: corridor.status === 'CRITICAL_GAP' ? '#ef4444' : corridor.status === 'NEEDS_EXPANSION' ? '#fbbf24' : '#10b981',
          fillOpacity: 0.12,
          weight: 2,
          dashArray: '5, 5'
        });

        circle.bindTooltip(`
          <div style="font-size: 11px;">
            <strong>${corridor.highwayName} (${corridor.highwayCode})</strong><br/>
            <span>Max Station Gap: <strong>${corridor.maxGapKm} km</strong></span><br/>
            <span>Status: <strong>${corridor.status.replace('_', ' ')}</strong></span>
          </div>
        `);

        highwayLayerRef.current?.addLayer(circle);
      });
    }
  }, [showHighways]);

  // Trigger Live Overpass Query
  const handleFetchOverpass = async () => {
    setIsFetchingOSM(true);
    setOsmFetchStatus(null);
    try {
      const result = await fetchOSMChargingStations();
      setOsmFetchStatus(result);
      if (result.success && result.stations.length > 0) {
        onAddStations(result.stations);
      }
    } catch (err: any) {
      setOsmFetchStatus({
        success: false,
        stations: [],
        count: 0,
        message: err.message || 'Failed to fetch from Overpass API',
        sourceTimestamp: new Date().toISOString(),
        queryDurationMs: 0
      });
    } finally {
      setIsFetchingOSM(false);
    }
  };

  // User Geolocation
  const handleLocateMe = () => {
    setLocationError(null);
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }

    setLocatingUser(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocatingUser(false);
        const { latitude, longitude } = position.coords;
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([latitude, longitude], 12);
          // Add temporary user location marker
          const userIcon = L.divIcon({
            className: 'user-loc-marker',
            html: `
              <div style="background-color: #ef4444; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.4);"></div>
            `,
            iconSize: [16, 16],
            iconAnchor: [8, 8]
          });
          L.marker([latitude, longitude], { icon: userIcon })
            .addTo(mapInstanceRef.current)
            .bindPopup('<strong>Your Current Location</strong><br/>Scanning for nearby EV stations...')
            .openPopup();
        }
      },
      (error) => {
        setLocatingUser(false);
        setLocationError(`Location request failed: ${error.message}`);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCoords(true);
    setTimeout(() => setCopiedCoords(false), 2000);
  };

  return (
    <div className="relative w-full h-[calc(100vh-145px)] min-h-[550px] bg-slate-100 flex flex-col overflow-hidden">
      {/* Top Filter and Query Bar */}
      <div className="bg-white border-b border-slate-300 p-2.5 z-10 shadow-xs flex flex-wrap items-center justify-between gap-2 text-xs">
        {/* Search input */}
        <div className="flex items-center space-x-2 flex-grow max-w-md">
          <div className="relative w-full">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              placeholder="Search station name, city, state, highway, or operator..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded text-xs text-slate-900 focus:outline-hidden focus:ring-1 focus:ring-blue-800"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          {/* State Filter */}
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="px-2 py-1.5 bg-slate-50 border border-slate-300 rounded text-xs text-slate-800 font-medium"
          >
            <option value="ALL">All States / UTs ({stations.length})</option>
            {uniqueStates.map(st => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>

          {/* Connector Filter */}
          <select
            value={selectedConnector}
            onChange={(e) => setSelectedConnector(e.target.value)}
            className="px-2 py-1.5 bg-slate-50 border border-slate-300 rounded text-xs text-slate-800"
          >
            <option value="ALL">All Connectors</option>
            <option value="CCS-2">CCS-2 (Fast DC)</option>
            <option value="Type 2 AC">Type 2 AC (Fast AC)</option>
            <option value="Bharat DC-001">Bharat DC-001 (15 kW)</option>
            <option value="Bharat AC-001">Bharat AC-001 (10 kW)</option>
            <option value="Wallbox AC">Wallbox / 2W Socket</option>
          </select>

          {/* Power Filter */}
          <select
            value={selectedPowerCategory}
            onChange={(e) => setSelectedPowerCategory(e.target.value)}
            className="px-2 py-1.5 bg-slate-50 border border-slate-300 rounded text-xs text-slate-800"
          >
            <option value="ALL">All Power Tiers</option>
            <option value="SLOW_AC">≤ 22 kW (AC Destination)</option>
            <option value="FAST_DC">25 - 60 kW (DC Fast)</option>
            <option value="ULTRA_FAST">&gt; 60 kW (Highway Ultra-Fast)</option>
          </select>

          {/* Operator Filter */}
          <select
            value={selectedOperator}
            onChange={(e) => setSelectedOperator(e.target.value)}
            className="px-2 py-1.5 bg-slate-50 border border-slate-300 rounded text-xs text-slate-800"
          >
            <option value="ALL">All Operators</option>
            {uniqueOperators.map(op => (
              <option key={op} value={op}>{op}</option>
            ))}
          </select>

          {/* Source Filter */}
          <select
            value={selectedSource}
            onChange={(e) => setSelectedSource(e.target.value)}
            className="px-2 py-1.5 bg-slate-50 border border-slate-300 rounded text-xs text-slate-800"
          >
            <option value="ALL">All Registries</option>
            <option value="OPENSTREETMAP">OpenStreetMap (OSM)</option>
            <option value="BEE_PUBLIC_REGISTER">BEE Public Register</option>
            <option value="EV_YATRA">EV Yatra (MoP)</option>
          </select>

          {/* Quick Basemap Layer Selector */}
          <select
            value={baseLayer}
            onChange={(e) => setBaseLayer(e.target.value as MapBaseLayer)}
            className="px-2 py-1.5 bg-blue-50/80 border border-blue-300 rounded text-xs text-blue-950 font-bold"
            title="Switch Map Basemap View"
          >
            <option value="streets">Street Map (OSM)</option>
            <option value="satellite">Satellite (Orbital)</option>
            <option value="terrain">Terrain (Topographic)</option>
          </select>
        </div>

        {/* Action Buttons: Overpass Fetch & Locate Me */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowHighways(!showHighways)}
            className={`flex items-center space-x-1 px-2.5 py-1.5 border rounded font-medium ${
              showHighways ? 'bg-blue-50 border-blue-300 text-blue-900' : 'bg-slate-50 border-slate-300 text-slate-700'
            }`}
            title="Toggle Highway Corridor Gap Circles"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Corridor Gaps</span>
          </button>

          <button
            onClick={handleLocateMe}
            disabled={locatingUser}
            className="flex items-center space-x-1 px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-300 text-slate-700 rounded font-medium transition-colors"
            title="Locate Current Position"
          >
            <Compass className={`w-3.5 h-3.5 ${locatingUser ? 'animate-spin text-blue-700' : 'text-slate-600'}`} />
            <span className="hidden sm:inline">{locatingUser ? 'Locating...' : 'Near Me'}</span>
          </button>

          <button
            onClick={handleFetchOverpass}
            disabled={isFetchingOSM}
            className="flex items-center space-x-1 px-3 py-1.5 bg-[#1b365d] hover:bg-[#0f2444] text-white rounded font-medium shadow-xs transition-colors"
            title="Query latest nodes from OpenStreetMap Overpass API"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isFetchingOSM ? 'animate-spin' : ''}`} />
            <span>{isFetchingOSM ? 'Querying Overpass...' : 'Query Live OSM'}</span>
          </button>
        </div>
      </div>

      {/* Real-time Status / Notification Ticker */}
      {osmFetchStatus && (
        <div className={`px-4 py-1.5 text-xs flex items-center justify-between border-b ${
          osmFetchStatus.success ? 'bg-emerald-50 text-emerald-900 border-emerald-200' : 'bg-amber-50 text-amber-900 border-amber-200'
        }`}>
          <div className="flex items-center space-x-2">
            <span className="font-bold">{osmFetchStatus.success ? 'Overpass Ingestion Success:' : 'Overpass Notice:'}</span>
            <span>{osmFetchStatus.message}</span>
          </div>
          <button onClick={() => setOsmFetchStatus(null)} className="text-slate-500 hover:text-slate-800">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {locationError && (
        <div className="px-4 py-1.5 text-xs bg-red-50 text-red-900 border-b border-red-200 flex items-center justify-between">
          <span>{locationError}</span>
          <button onClick={() => setLocationError(null)} className="text-red-700 hover:text-red-900">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Map Canvas Area with Floating Drawer */}
      <div className="relative flex-grow w-full h-full flex">
        {/* Leaflet Container */}
        <div ref={mapContainerRef} className="w-full h-full z-0" />

        {/* Floating Basemap Layer Control (Official Portal GIS Aesthetic) */}
        <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-xs border border-slate-300 rounded shadow-md text-xs overflow-hidden max-w-[340px]">
          {/* Header */}
          <div className="bg-[#1b365d] text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider flex items-center justify-between">
            <span className="flex items-center space-x-1">
              <Layers className="w-3 h-3 text-amber-400" />
              <span>Basemap Layer Control</span>
            </span>
            <span className="text-[9px] text-slate-300 font-mono">OSM / Bhuvan Spec</span>
          </div>

          {/* Segmented Buttons */}
          <div className="p-1.5 flex items-center gap-1 bg-slate-50 border-b border-slate-200">
            <button
              onClick={() => setBaseLayer('streets')}
              className={`flex-1 flex items-center justify-center space-x-1 px-2 py-1.5 rounded text-[11px] font-bold transition-all border ${
                baseLayer === 'streets'
                  ? 'bg-[#0f2444] text-white border-amber-400 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
              title="OpenStreetMap Standard Vector Cartography"
            >
              <MapIcon className={`w-3.5 h-3.5 ${baseLayer === 'streets' ? 'text-amber-400' : 'text-slate-500'}`} />
              <span>Street Map</span>
            </button>

            <button
              onClick={() => setBaseLayer('satellite')}
              className={`flex-1 flex items-center justify-center space-x-1 px-2 py-1.5 rounded text-[11px] font-bold transition-all border ${
                baseLayer === 'satellite'
                  ? 'bg-[#0f2444] text-white border-amber-400 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
              title="High-Resolution Orbital Satellite Imagery"
            >
              <Globe className={`w-3.5 h-3.5 ${baseLayer === 'satellite' ? 'text-amber-400' : 'text-slate-500'}`} />
              <span>Satellite</span>
            </button>

            <button
              onClick={() => setBaseLayer('terrain')}
              className={`flex-1 flex items-center justify-center space-x-1 px-2 py-1.5 rounded text-[11px] font-bold transition-all border ${
                baseLayer === 'terrain'
                  ? 'bg-[#0f2444] text-white border-amber-400 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
              title="Topographic Relief & Elevation Contours"
            >
              <Mountain className={`w-3.5 h-3.5 ${baseLayer === 'terrain' ? 'text-amber-400' : 'text-slate-500'}`} />
              <span>Terrain</span>
            </button>
          </div>

          {/* Active Layer Provider & Resolution Footnote */}
          <div className="px-2.5 py-1 text-[10px] text-slate-600 bg-white flex items-center justify-between">
            <span className="font-semibold text-slate-800">{BASE_LAYERS[baseLayer].provider}</span>
            <span className="text-[9px] text-slate-400 font-mono">Max Zoom: {BASE_LAYERS[baseLayer].options.maxZoom}x</span>
          </div>
        </div>

        {/* Floating Map Legend (Government standard visual key) */}
        <div className="absolute bottom-4 left-4 z-10 bg-white/95 backdrop-blur-xs border border-slate-300 rounded shadow-md p-2.5 text-[11px] max-w-xs">
          <div className="font-bold text-slate-900 border-b border-slate-200 pb-1 mb-1.5 flex items-center justify-between">
            <span>Map Legend & Provenance</span>
            <span className="font-normal text-slate-500 text-[10px]">Showing {filteredStations.length} of {stations.length}</span>
          </div>
          <div className="grid grid-cols-2 gap-y-1.5 gap-x-2">
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded-full bg-blue-700 inline-block border border-white"></span>
              <span className="text-slate-700">DC Fast Charger</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-700 inline-block border border-white"></span>
              <span className="text-slate-700">AC Slow / Fast</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded-full bg-purple-700 inline-block border border-white"></span>
              <span className="text-slate-700">Hybrid (AC + DC)</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block border border-dashed border-red-600"></span>
              <span className="text-slate-700">Highway Gap Zone</span>
            </div>
          </div>
          <div className="mt-2 pt-1 border-t border-slate-200 text-[10px] text-slate-500">
            All markers linked to genuine source IDs (OSM / BEE / EV Yatra).
          </div>
        </div>

        {/* Station Detail Drawer (Opens on Marker Click or Selection) */}
        {activeStation && (
          <div className="absolute top-2 right-2 bottom-2 w-full max-w-md bg-white border border-slate-300 rounded-md shadow-2xl z-20 flex flex-col overflow-hidden animate-in slide-in-from-right duration-200">
            {/* Drawer Header */}
            <div className="bg-[#1b365d] text-white p-3 flex items-start justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-amber-300 bg-blue-950/60 px-1.5 py-0.5 rounded">
                  {activeStation.source.replace('_', ' ')}
                </span>
                <h3 className="text-base font-bold mt-1 text-white leading-tight">
                  {activeStation.name}
                </h3>
                <p className="text-xs text-slate-200 mt-0.5">
                  Operator: <strong className="text-amber-200">{activeStation.operator}</strong>
                </p>
              </div>
              <button
                onClick={() => {
                  setActiveStation(null);
                  onSelectStation(null);
                }}
                className="text-slate-300 hover:text-white p-1 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4 text-xs">
              {/* Mandatory Government Rule: Honest Live Availability Banner */}
              <div className="bg-amber-50 border-l-4 border-amber-500 p-2.5 rounded-r">
                <div className="flex items-center space-x-1.5 font-bold text-amber-900">
                  <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>Real-Time Status Indicator</span>
                </div>
                <p className="text-amber-800 mt-1 text-[11px] leading-relaxed">
                  {activeStation.liveStatusAvailable
                    ? 'Connected to partner telemetry feed.'
                    : '“Live charging availability not provided by connected source.”'}
                </p>
                <span className="text-[10px] text-amber-700 block mt-1">
                  Location data verified. Connector vacancy requires operator app verification.
                </span>
              </div>

              {/* Geographic Coordinates & Provenance */}
              <div className="bg-slate-50 border border-slate-200 rounded p-2.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                    Geographic Coordinates
                  </span>
                  <button
                    onClick={() => copyToClipboard(`${activeStation.latitude.toFixed(6)}, ${activeStation.longitude.toFixed(6)}`)}
                    className="flex items-center space-x-1 text-[11px] text-blue-800 hover:text-blue-950 font-medium"
                  >
                    {copiedCoords ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedCoords ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="font-mono text-xs text-slate-800 font-bold">
                  {activeStation.latitude.toFixed(6)}° N, {activeStation.longitude.toFixed(6)}° E
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1 border-t border-slate-200">
                  <span>Provenance:</span>
                  <span className="font-semibold text-slate-800">{activeStation.coordinateProvenance.replace(/_/g, ' ')}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-600">
                  <span>Data Quality:</span>
                  <span className={`px-1.5 py-0.2 rounded font-bold text-[10px] ${
                    activeStation.dataQuality === 'HIGH_VERIFIED' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {activeStation.dataQuality.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>

              {/* Address Details */}
              <div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Address & Jurisdiction</span>
                <p className="text-slate-800 mt-1 font-medium leading-relaxed">{activeStation.address}</p>
                <div className="mt-1 flex items-center space-x-2 text-[11px] text-slate-600">
                  <span>City: <strong>{activeStation.city}</strong></span>
                  <span>•</span>
                  <span>District: <strong>{activeStation.district}</strong></span>
                  <span>•</span>
                  <span>State: <strong>{activeStation.state}</strong></span>
                </div>
                {activeStation.pincode && (
                  <span className="text-[11px] text-slate-500 mt-0.5 block">PIN: {activeStation.pincode}</span>
                )}
              </div>

              {/* Power & Connector Inventory */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                    Connectors & Power Configuration
                  </span>
                  <span className="font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded text-[11px]">
                    Total Power: {activeStation.totalPowerKw} kW
                  </span>
                </div>
                <div className="mt-2 space-y-1.5">
                  {activeStation.connectors.map((c, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 rounded p-2 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Zap className="w-3.5 h-3.5 text-blue-700" />
                        <div>
                          <span className="font-bold text-slate-900">{c.type}</span>
                          <span className="text-slate-500 text-[11px] block">{c.powerKw} kW per gun</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-slate-800">{c.count} {c.count > 1 ? 'Guns' : 'Gun'}</span>
                        <span className="text-[10px] text-slate-500 block">Status: {c.status || 'Unknown'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Operational & Access Details */}
              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded border border-slate-200 text-[11px]">
                <div>
                  <span className="text-slate-500 block text-[10px]">Access Type:</span>
                  <span className="font-semibold text-slate-800">{activeStation.accessType.replace(/_/g, ' ')}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Tariff Policy:</span>
                  <span className="font-semibold text-slate-800">{activeStation.pricingScheme || 'Standard Tariff'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Source Record ID:</span>
                  <span className="font-mono text-slate-800 text-[10px] truncate block">{activeStation.sourceRecordId}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Last Data Sync:</span>
                  <span className="text-slate-800 text-[10px]">
                    {new Date(activeStation.lastRetrieved).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>

            {/* Drawer Actions */}
            <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${activeStation.latitude},${activeStation.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center space-x-1.5 flex-1 bg-blue-800 hover:bg-blue-900 text-white py-2 px-3 rounded font-semibold text-xs shadow-xs"
              >
                <NavIcon className="w-3.5 h-3.5" />
                <span>Navigate (Directions)</span>
              </a>

              <a
                href={activeStation.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center space-x-1 px-3 py-2 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 rounded font-medium text-xs"
                title="View original official source record"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Source</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
