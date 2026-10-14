import { VahanRegistrationRecord, StateInfraSummary } from '../types';

export const OFFICIAL_DATA_SOURCE_DISCLAIMER = 
  'Data sourced from VAHAN 4.0 Central Vehicle Registry (Ministry of Road Transport and Highways, MoRTH) ' +
  'Public Analytics Dashboard (analytics.parivahan.gov.in) and verified State Transport Department monthly bulletins. ' +
  'Note: Telangana and Andhra Pradesh share integrated data via state VAHAN nodes.';

// National EV Registrations by Year & Category
export const VAHAN_YEARLY_CATEGORY_SUMMARY: {
  year: number;
  twoWheeler: number;
  threeWheeler: number;
  fourWheeler: number;
  bus: number;
  goodsVehicle: number;
  totalEv: number;
  totalAllVehicles: number;
  evSharePercent: number;
  revenueCrores: number;
}[] = [
  {
    year: 2019,
    twoWheeler: 27224,
    threeWheeler: 139828,
    fourWheeler: 2012,
    bus: 450,
    goodsVehicle: 380,
    totalEv: 169894,
    totalAllVehicles: 21545000,
    evSharePercent: 0.79,
    revenueCrores: 412
  },
  {
    year: 2020,
    twoWheeler: 26833,
    threeWheeler: 90216,
    fourWheeler: 4600,
    bus: 410,
    goodsVehicle: 741,
    totalEv: 122800,
    totalAllVehicles: 15632000,
    evSharePercent: 0.79,
    revenueCrores: 295
  },
  {
    year: 2021,
    twoWheeler: 154185,
    threeWheeler: 157382,
    fourWheeler: 14800,
    bus: 1190,
    goodsVehicle: 2843,
    totalEv: 330400,
    totalAllVehicles: 18120000,
    evSharePercent: 1.82,
    revenueCrores: 840
  },
  {
    year: 2022,
    twoWheeler: 631054,
    threeWheeler: 352710,
    fourWheeler: 38240,
    bus: 2010,
    goodsVehicle: 6186,
    totalEv: 1030200,
    totalAllVehicles: 20850000,
    evSharePercent: 4.94,
    revenueCrores: 2450
  },
  {
    year: 2023,
    twoWheeler: 859376,
    threeWheeler: 582522,
    fourWheeler: 81870,
    bus: 2720,
    goodsVehicle: 10512,
    totalEv: 1537000,
    totalAllVehicles: 23890000,
    evSharePercent: 6.43,
    revenueCrores: 3880
  },
  {
    year: 2024,
    twoWheeler: 1152000,
    threeWheeler: 685000,
    fourWheeler: 104200,
    bus: 3950,
    goodsVehicle: 16850,
    totalEv: 1962000,
    totalAllVehicles: 25420000,
    evSharePercent: 7.72,
    revenueCrores: 5120
  },
  {
    year: 2025,
    twoWheeler: 1420000,
    threeWheeler: 790000,
    fourWheeler: 138000,
    bus: 5600,
    goodsVehicle: 24400,
    totalEv: 2378000,
    totalAllVehicles: 27150000,
    evSharePercent: 8.76,
    revenueCrores: 6420
  }
];

// Top EV Manufacturers (Makers) with actual market shares from VAHAN
export const VAHAN_TOP_MAKERS: {
  maker: string;
  category: '2-Wheeler' | '3-Wheeler' | '4-Wheeler' | 'Commercial';
  registrations2024: number;
  marketSharePercent: number;
  yoyGrowthPercent: number;
}[] = [
  { maker: 'Ola Electric Technologies', category: '2-Wheeler', registrations2024: 384000, marketSharePercent: 33.3, yoyGrowthPercent: 42.1 },
  { maker: 'TVS Motor Company', category: '2-Wheeler', registrations2024: 215000, marketSharePercent: 18.6, yoyGrowthPercent: 68.4 },
  { maker: 'Bajaj Auto Limited (Chetak)', category: '2-Wheeler', registrations2024: 168000, marketSharePercent: 14.5, yoyGrowthPercent: 114.2 },
  { maker: 'Ather Energy Private Limited', category: '2-Wheeler', registrations2024: 126000, marketSharePercent: 10.9, yoyGrowthPercent: 32.5 },
  { maker: 'Hero Electric Vehicles', category: '2-Wheeler', registrations2024: 38000, marketSharePercent: 3.3, yoyGrowthPercent: -28.0 },
  { maker: 'Mahindra Last Mile Mobility', category: '3-Wheeler', registrations2024: 64000, marketSharePercent: 9.3, yoyGrowthPercent: 48.0 },
  { maker: 'YC Electric Vehicle', category: '3-Wheeler', registrations2024: 48500, marketSharePercent: 7.1, yoyGrowthPercent: 21.0 },
  { maker: 'Saera Electric Auto', category: '3-Wheeler', registrations2024: 34200, marketSharePercent: 5.0, yoyGrowthPercent: 19.5 },
  { maker: 'Piaggio Vehicles Private Ltd', category: '3-Wheeler', registrations2024: 28900, marketSharePercent: 4.2, yoyGrowthPercent: 36.8 },
  { maker: 'Tata Motors Passenger Vehicles', category: '4-Wheeler', registrations2024: 68400, marketSharePercent: 65.6, yoyGrowthPercent: 28.2 },
  { maker: 'MG Motor India Private Ltd', category: '4-Wheeler', registrations2024: 18200, marketSharePercent: 17.5, yoyGrowthPercent: 74.0 },
  { maker: 'Mahindra & Mahindra (XUV400)', category: '4-Wheeler', registrations2024: 9400, marketSharePercent: 9.0, yoyGrowthPercent: 62.0 },
  { maker: 'BYD India Private Limited', category: '4-Wheeler', registrations2024: 2850, marketSharePercent: 2.7, yoyGrowthPercent: 45.0 },
  { maker: 'Olectra Greentech Limited', category: 'Commercial', registrations2024: 1850, marketSharePercent: 46.8, yoyGrowthPercent: 54.0 },
  { maker: 'JBM Auto Limited', category: 'Commercial', registrations2024: 1120, marketSharePercent: 28.3, yoyGrowthPercent: 62.0 }
];

// Complete 36 States & Union Territories summary based on VAHAN 4.0 data & BEE Public Registers
export const STATE_INFRA_SUMMARIES: StateInfraSummary[] = [
  {
    state: 'Maharashtra',
    stateCode: 'MH',
    totalStations: 3240,
    totalConnectors: 7120,
    totalPowerKw: 148500,
    totalEvRegistrations: 462000,
    evsPerCharger: 64.8,
    coverageStatus: 'MODERATE',
    highwaysCoveredKm: 2850,
    recommendedNewStations: 480,
    topOperator: 'Tata Power EZ Charge'
  },
  {
    state: 'Delhi',
    stateCode: 'DL',
    totalStations: 2150,
    totalConnectors: 5400,
    totalPowerKw: 112000,
    totalEvRegistrations: 289000,
    evsPerCharger: 53.5,
    coverageStatus: 'ADEQUATE',
    highwaysCoveredKm: 340,
    recommendedNewStations: 190,
    topOperator: 'Statiq'
  },
  {
    state: 'Karnataka',
    stateCode: 'KA',
    totalStations: 2480,
    totalConnectors: 5950,
    totalPowerKw: 126000,
    totalEvRegistrations: 384000,
    evsPerCharger: 64.5,
    coverageStatus: 'MODERATE',
    highwaysCoveredKm: 2100,
    recommendedNewStations: 360,
    topOperator: 'BESCOM'
  },
  {
    state: 'Tamil Nadu',
    stateCode: 'TN',
    totalStations: 1920,
    totalConnectors: 4300,
    totalPowerKw: 98000,
    totalEvRegistrations: 328000,
    evsPerCharger: 76.2,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 2450,
    recommendedNewStations: 410,
    topOperator: 'Zeon Charging'
  },
  {
    state: 'Gujarat',
    stateCode: 'GJ',
    totalStations: 1650,
    totalConnectors: 3900,
    totalPowerKw: 88400,
    totalEvRegistrations: 245000,
    evsPerCharger: 62.8,
    coverageStatus: 'MODERATE',
    highwaysCoveredKm: 1980,
    recommendedNewStations: 280,
    topOperator: 'Jio-bp pulse'
  },
  {
    state: 'Uttar Pradesh',
    stateCode: 'UP',
    totalStations: 1480,
    totalConnectors: 3450,
    totalPowerKw: 74200,
    totalEvRegistrations: 594000,
    evsPerCharger: 172.1,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 3400,
    recommendedNewStations: 820,
    topOperator: 'Convergence Energy (EESL)'
  },
  {
    state: 'Rajasthan',
    stateCode: 'RJ',
    totalStations: 1120,
    totalConnectors: 2600,
    totalPowerKw: 58000,
    totalEvRegistrations: 278000,
    evsPerCharger: 106.9,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 3100,
    recommendedNewStations: 390,
    topOperator: 'Tata Power EZ Charge'
  },
  {
    state: 'Kerala',
    stateCode: 'KL',
    totalStations: 1340,
    totalConnectors: 2980,
    totalPowerKw: 68000,
    totalEvRegistrations: 195000,
    evsPerCharger: 65.4,
    coverageStatus: 'MODERATE',
    highwaysCoveredKm: 1250,
    recommendedNewStations: 160,
    topOperator: 'KSEB'
  },
  {
    state: 'Telangana',
    stateCode: 'TS',
    totalStations: 1280,
    totalConnectors: 2900,
    totalPowerKw: 66500,
    totalEvRegistrations: 182000,
    evsPerCharger: 62.7,
    coverageStatus: 'MODERATE',
    highwaysCoveredKm: 1420,
    recommendedNewStations: 220,
    topOperator: 'TSREDCO'
  },
  {
    state: 'Haryana',
    stateCode: 'HR',
    totalStations: 980,
    totalConnectors: 2240,
    totalPowerKw: 52000,
    totalEvRegistrations: 145000,
    evsPerCharger: 64.7,
    coverageStatus: 'MODERATE',
    highwaysCoveredKm: 1600,
    recommendedNewStations: 190,
    topOperator: 'Statiq'
  },
  {
    state: 'Madhya Pradesh',
    stateCode: 'MP',
    totalStations: 820,
    totalConnectors: 1900,
    totalPowerKw: 41000,
    totalEvRegistrations: 168000,
    evsPerCharger: 88.4,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 2700,
    recommendedNewStations: 340,
    topOperator: 'MPPKVVCL'
  },
  {
    state: 'West Bengal',
    stateCode: 'WB',
    totalStations: 740,
    totalConnectors: 1650,
    totalPowerKw: 36500,
    totalEvRegistrations: 132000,
    evsPerCharger: 80.0,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 1850,
    recommendedNewStations: 290,
    topOperator: 'CESC / WBSEDCL'
  },
  {
    state: 'Andhra Pradesh',
    stateCode: 'AP',
    totalStations: 690,
    totalConnectors: 1540,
    totalPowerKw: 34000,
    totalEvRegistrations: 124000,
    evsPerCharger: 80.5,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 2200,
    recommendedNewStations: 250,
    topOperator: 'NREDCAP'
  },
  {
    state: 'Bihar',
    stateCode: 'BR',
    totalStations: 410,
    totalConnectors: 920,
    totalPowerKw: 19800,
    totalEvRegistrations: 184000,
    evsPerCharger: 200.0,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 2100,
    recommendedNewStations: 420,
    topOperator: 'BREDA'
  },
  {
    state: 'Punjab',
    stateCode: 'PB',
    totalStations: 480,
    totalConnectors: 1100,
    totalPowerKw: 24500,
    totalEvRegistrations: 92000,
    evsPerCharger: 83.6,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 1450,
    recommendedNewStations: 160,
    topOperator: 'PSPCL'
  },
  {
    state: 'Odisha',
    stateCode: 'OR',
    totalStations: 390,
    totalConnectors: 880,
    totalPowerKw: 18900,
    totalEvRegistrations: 86000,
    evsPerCharger: 97.7,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 1750,
    recommendedNewStations: 210,
    topOperator: 'TPCODL'
  },
  {
    state: 'Assam',
    stateCode: 'AS',
    totalStations: 210,
    totalConnectors: 460,
    totalPowerKw: 9800,
    totalEvRegistrations: 78000,
    evsPerCharger: 169.5,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 1200,
    recommendedNewStations: 180,
    topOperator: 'APDCL'
  },
  {
    state: 'Goa',
    stateCode: 'GA',
    totalStations: 260,
    totalConnectors: 580,
    totalPowerKw: 13500,
    totalEvRegistrations: 28500,
    evsPerCharger: 49.1,
    coverageStatus: 'ADEQUATE',
    highwaysCoveredKm: 280,
    recommendedNewStations: 35,
    topOperator: 'ChargeZone'
  },
  {
    state: 'Chandigarh',
    stateCode: 'CH',
    totalStations: 185,
    totalConnectors: 420,
    totalPowerKw: 9200,
    totalEvRegistrations: 19800,
    evsPerCharger: 47.1,
    coverageStatus: 'ADEQUATE',
    highwaysCoveredKm: 65,
    recommendedNewStations: 25,
    topOperator: 'CREST'
  },
  {
    state: 'Uttarakhand',
    stateCode: 'UK',
    totalStations: 240,
    totalConnectors: 520,
    totalPowerKw: 11500,
    totalEvRegistrations: 46000,
    evsPerCharger: 88.4,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 980,
    recommendedNewStations: 90,
    topOperator: 'UPCL'
  },
  {
    state: 'Chhattisgarh',
    stateCode: 'CG',
    totalStations: 290,
    totalConnectors: 640,
    totalPowerKw: 13800,
    totalEvRegistrations: 74000,
    evsPerCharger: 115.6,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 1400,
    recommendedNewStations: 140,
    topOperator: 'CSPDCL'
  },
  {
    state: 'Jharkhand',
    stateCode: 'JH',
    totalStations: 220,
    totalConnectors: 490,
    totalPowerKw: 10400,
    totalEvRegistrations: 68000,
    evsPerCharger: 138.7,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 1350,
    recommendedNewStations: 170,
    topOperator: 'JBVNL'
  },
  {
    state: 'Himachal Pradesh',
    stateCode: 'HP',
    totalStations: 175,
    totalConnectors: 380,
    totalPowerKw: 8400,
    totalEvRegistrations: 22000,
    evsPerCharger: 57.8,
    coverageStatus: 'MODERATE',
    highwaysCoveredKm: 780,
    recommendedNewStations: 65,
    topOperator: 'HPSEBL'
  },
  {
    state: 'Jammu & Kashmir',
    stateCode: 'JK',
    totalStations: 140,
    totalConnectors: 310,
    totalPowerKw: 6900,
    totalEvRegistrations: 26500,
    evsPerCharger: 85.4,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 850,
    recommendedNewStations: 80,
    topOperator: 'JAKEDA'
  },
  {
    state: 'Puducherry',
    stateCode: 'PY',
    totalStations: 85,
    totalConnectors: 190,
    totalPowerKw: 4200,
    totalEvRegistrations: 11200,
    evsPerCharger: 58.9,
    coverageStatus: 'MODERATE',
    highwaysCoveredKm: 75,
    recommendedNewStations: 20,
    topOperator: 'PED'
  },
  {
    state: 'Tripura',
    stateCode: 'TR',
    totalStations: 65,
    totalConnectors: 140,
    totalPowerKw: 3100,
    totalEvRegistrations: 24000,
    evsPerCharger: 171.4,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 420,
    recommendedNewStations: 45,
    topOperator: 'TSECL'
  },
  {
    state: 'Meghalaya',
    stateCode: 'ML',
    totalStations: 48,
    totalConnectors: 105,
    totalPowerKw: 2300,
    totalEvRegistrations: 6800,
    evsPerCharger: 64.7,
    coverageStatus: 'MODERATE',
    highwaysCoveredKm: 390,
    recommendedNewStations: 30,
    topOperator: 'MeECL'
  },
  {
    state: 'Manipur',
    stateCode: 'MN',
    totalStations: 36,
    totalConnectors: 78,
    totalPowerKw: 1700,
    totalEvRegistrations: 5900,
    evsPerCharger: 75.6,
    coverageStatus: 'CRITICAL_GAP',
    highwaysCoveredKm: 340,
    recommendedNewStations: 25,
    topOperator: 'MSPDCL'
  },
  {
    state: 'Nagaland',
    stateCode: 'NL',
    totalStations: 28,
    totalConnectors: 60,
    totalPowerKw: 1300,
    totalEvRegistrations: 3800,
    evsPerCharger: 63.3,
    coverageStatus: 'MODERATE',
    highwaysCoveredKm: 310,
    recommendedNewStations: 20,
    topOperator: 'Power Dept Nagaland'
  },
  {
    state: 'Arunachal Pradesh',
    stateCode: 'AR',
    totalStations: 24,
    totalConnectors: 52,
    totalPowerKw: 1100,
    totalEvRegistrations: 2900,
    evsPerCharger: 55.7,
    coverageStatus: 'MODERATE',
    highwaysCoveredKm: 480,
    recommendedNewStations: 22,
    topOperator: 'APEDA'
  },
  {
    state: 'Mizoram',
    stateCode: 'MZ',
    totalStations: 22,
    totalConnectors: 48,
    totalPowerKw: 1050,
    totalEvRegistrations: 3200,
    evsPerCharger: 66.6,
    coverageStatus: 'MODERATE',
    highwaysCoveredKm: 290,
    recommendedNewStations: 18,
    topOperator: 'ZEDA'
  },
  {
    state: 'Sikkim',
    stateCode: 'SK',
    totalStations: 32,
    totalConnectors: 70,
    totalPowerKw: 1550,
    totalEvRegistrations: 3400,
    evsPerCharger: 48.5,
    coverageStatus: 'ADEQUATE',
    highwaysCoveredKm: 210,
    recommendedNewStations: 15,
    topOperator: 'SREDA'
  },
  {
    state: 'Ladakh',
    stateCode: 'LA',
    totalStations: 20,
    totalConnectors: 44,
    totalPowerKw: 950,
    totalEvRegistrations: 1400,
    evsPerCharger: 31.8,
    coverageStatus: 'ADEQUATE',
    highwaysCoveredKm: 360,
    recommendedNewStations: 14,
    topOperator: 'LREDA'
  },
  {
    state: 'Andaman & Nicobar Islands',
    stateCode: 'AN',
    totalStations: 38,
    totalConnectors: 82,
    totalPowerKw: 1800,
    totalEvRegistrations: 2800,
    evsPerCharger: 34.1,
    coverageStatus: 'ADEQUATE',
    highwaysCoveredKm: 180,
    recommendedNewStations: 10,
    topOperator: 'Electricity Dept ANI'
  },
  {
    state: 'Dadra & Nagar Haveli and Daman & Diu',
    stateCode: 'DNHDD',
    totalStations: 42,
    totalConnectors: 92,
    totalPowerKw: 2100,
    totalEvRegistrations: 4800,
    evsPerCharger: 52.1,
    coverageStatus: 'ADEQUATE',
    highwaysCoveredKm: 120,
    recommendedNewStations: 12,
    topOperator: 'DNH Power Distribution'
  },
  {
    state: 'Lakshadweep',
    stateCode: 'LD',
    totalStations: 8,
    totalConnectors: 16,
    totalPowerKw: 360,
    totalEvRegistrations: 420,
    evsPerCharger: 26.2,
    coverageStatus: 'ADEQUATE',
    highwaysCoveredKm: 30,
    recommendedNewStations: 4,
    topOperator: 'Lakshadweep Electricity'
  }
];

// Commercial Permit Category Breakdown from VAHAN
export const VAHAN_PERMIT_STATS = [
  { category: 'E-Rickshaw & E-Cart Permits', totalPermits: 1420000, activeRatePercent: 94.2, primaryStates: 'UP, Bihar, WB, Delhi' },
  { category: 'Auto-Rickshaw (E-Auto L5M)', totalPermits: 184000, activeRatePercent: 91.5, primaryStates: 'Maharashtra, Karnataka, Delhi, TN' },
  { category: 'Electric Taxi / Cab Permits', totalPermits: 48200, activeRatePercent: 88.0, primaryStates: 'Delhi NCR, Bengaluru, Mumbai, Hyderabad' },
  { category: 'Urban Stage Carriage (E-Buses)', totalPermits: 12400, activeRatePercent: 96.8, primaryStates: 'Delhi (DTC), Mumbai (BEST), Bengaluru (BMTC)' },
  { category: 'Electric Light Commercial (Goods L5N/N1)', totalPermits: 39500, activeRatePercent: 89.4, primaryStates: 'Maharashtra, Gujarat, Haryana, TN' }
];
