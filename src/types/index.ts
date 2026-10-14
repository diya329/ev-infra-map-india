export type SourceType = 'OPENSTREETMAP' | 'BEE_PUBLIC_REGISTER' | 'EV_YATRA' | 'OPERATOR_API' | 'CITIZEN_VERIFIED';

export type CoordinateProvenance = 
  | 'SOURCE_GPS_VERIFIED' 
  | 'GEOMETRY_CENTROID' 
  | 'GEOCODED_ADDRESS' 
  | 'APPROXIMATE_DISTRICT';

export type DataQualityTier = 'HIGH_VERIFIED' | 'MEDIUM_CONFIRMED' | 'BASIC_COORDINATE_ONLY';

export type ConnectorType = 
  | 'CCS-2' 
  | 'Type 2 AC' 
  | 'Bharat DC-001' 
  | 'Bharat AC-001' 
  | 'CHAdeMO' 
  | 'GB/T' 
  | '3-Pin Domestic (16A)' 
  | 'Wallbox AC';

export type CurrentType = 'AC' | 'DC' | 'HYBRID_AC_DC';

export interface ChargingConnector {
  type: ConnectorType;
  powerKw: number;
  count: number;
  status?: 'AVAILABLE' | 'OCCUPIED' | 'OUT_OF_SERVICE' | 'UNKNOWN';
}

export interface EVStation {
  id: string;
  sourceRecordId: string;
  name: string;
  operator: string;
  address: string;
  city: string;
  district: string;
  state: string;
  pincode?: string;
  latitude: number;
  longitude: number;
  currentType: CurrentType;
  connectors: ChargingConnector[];
  totalPowerKw: number;
  pricingScheme?: string;
  accessType: 'PUBLIC_24X7' | 'PUBLIC_RESTRICTED_HOURS' | 'COMMERCIAL_MALL' | 'HOTEL_GUEST' | 'HIGHWAY_AMENITY';
  source: SourceType;
  sourceUrl: string;
  coordinateProvenance: CoordinateProvenance;
  dataQuality: DataQualityTier;
  lastRetrieved: string;
  liveStatusAvailable: boolean;
  liveStatusMessage?: string;
  rawTags?: Record<string, string>;
}

export interface VahanRegistrationRecord {
  id: string;
  year: number;
  month?: number;
  state: string;
  rtoCode?: string;
  vehicleCategory: '2-Wheeler' | '3-Wheeler' | '4-Wheeler' | 'Bus' | 'Goods Vehicle';
  fuelType: 'Electric' | 'Strong Hybrid' | 'Plug-in Hybrid' | 'Petrol' | 'Diesel' | 'CNG';
  registrations: number;
  makerName: string;
  revenueInrLakhs?: number;
  permitCount?: number;
}

export interface StateInfraSummary {
  state: string;
  stateCode: string;
  totalStations: number;
  totalConnectors: number;
  totalPowerKw: number;
  totalEvRegistrations: number;
  evsPerCharger: number;
  coverageStatus: 'ADEQUATE' | 'MODERATE' | 'CRITICAL_GAP';
  highwaysCoveredKm: number;
  recommendedNewStations: number;
  topOperator: string;
}

export interface HighwayCorridorGap {
  id: string;
  highwayCode: string;
  highwayName: string;
  startPoint: string;
  endPoint: string;
  totalLengthKm: number;
  stationCount: number;
  avgSpacingKm: number;
  maxGapKm: number;
  gapLocation: string;
  gapStartKm: number;
  gapEndKm: number;
  nearbySettlement: string;
  status: 'COMPLIANT' | 'NEEDS_EXPANSION' | 'CRITICAL_GAP';
  candidateSites: string[];
}

export interface RecommendationSite {
  id: string;
  candidateName: string;
  district: string;
  state: string;
  coordinates: [number, number];
  priorityScore: number; // 0 - 100
  urgency: 'HIGH' | 'MEDIUM' | 'PLANNED';
  rationale: string;
  factorScores: {
    evRegistrationDensity: number; // 0 - 100
    chargerDeficit: number; // 0 - 100
    highwayTrafficWeight: number; // 0 - 100
    gridProximityFeasibility: number; // 0 - 100
    commercialFootfall: number; // 0 - 100
  };
  recommendedChargerMix: {
    dcFast60kW: number;
    dcUltraFast120kW: number;
    acType2: number;
  };
  estimatedInvestmentInrLakhs: number;
  dataSources: string[];
  limitations: string;
}

export interface ForecastScenario {
  year: number;
  evStockProjected: number;
  chargersNeededTarget: number;
  chargersProjectedExisting: number;
  gapChargers: number;
  gridDemandMw: number;
  annualEnergyRequirementGwh: number;
  estimatedInvestmentCrores: number;
}

export interface CostParameters {
  acSlow3kWCost: number; // in INR
  acFast22kWCost: number;
  dcFast60kWCost: number;
  dcUltraFast120kWCost: number;
  transformerAndGridConnCost: number;
  civilWorksCost: number;
  annualMaintenancePercent: number;
  landLeaseCostPerYear: number;
}

export interface CitizenFeedback {
  id: string;
  timestamp: string;
  reportType: 'MISSING_STATION' | 'INCORRECT_COORDINATES' | 'STATION_CLOSED' | 'CONNECTOR_FAULT' | 'PRICING_UPDATE';
  stationName: string;
  stationId?: string;
  state: string;
  city: string;
  latitude?: number;
  longitude?: number;
  operator?: string;
  connectorTypeReported?: string;
  description: string;
  reporterEmail?: string;
  status: 'PENDING_REVIEW' | 'VERIFIED' | 'REJECTED';
  moderationNotes?: string;
}

export interface IoTTelemetry {
  stationId: string;
  stationName: string;
  isSensorConnected: boolean;
  ambientTempC?: number;
  cableTempC?: number;
  inputVoltageV?: number;
  phaseCurrentA?: number;
  leakageCurrentMa?: number;
  smokeDetected?: boolean;
  emergencyStopEngaged?: boolean;
  telemetryHealth: 'HEALTHY' | 'WARNING' | 'ALERT' | 'UNLINKED';
  lastPingTimestamp?: string;
}

export interface DataSourceHealth {
  id: string;
  name: string;
  officialUrl: string;
  category: 'REGULATORY' | 'GEOSPATIAL' | 'TELEMETRY' | 'REGISTRATION';
  lastAttempted: string;
  lastSuccessful: string;
  httpStatus: number;
  latencyMs: number;
  recordsLoaded: number;
  recordsDeduplicated: number;
  coordinateVerificationRate: number; // percentage
  status: 'OPERATIONAL' | 'DEGRADED' | 'RESTRICTED_ACCESS' | 'MANUAL_IMPORT_ONLY';
  notes: string;
}
