import { IoTTelemetry } from '../types';

export const SAFETY_THRESHOLDS = {
  maxCableTempC: 75.0, // IEC 61851-23 limit
  warningCableTempC: 60.0,
  maxAmbientTempC: 50.0,
  minVoltageV: 380.0, // 3-phase AC nominal 415V (-8%)
  maxVoltageV: 450.0, // (+8%)
  maxLeakageCurrentMa: 30.0, // RCD residual current device trip at 30mA
  warningLeakageCurrentMa: 15.0
};

export const INITIAL_TELEMETRY_RECORDS: IoTTelemetry[] = [
  {
    stationId: 'in-dl-001',
    stationName: 'Tata Power EZ Charge - NDMC Palika Kendra',
    isSensorConnected: true,
    ambientTempC: 31.4,
    cableTempC: 44.8,
    inputVoltageV: 416.2,
    phaseCurrentA: 88.5,
    leakageCurrentMa: 4.2,
    smokeDetected: false,
    emergencyStopEngaged: false,
    telemetryHealth: 'HEALTHY',
    lastPingTimestamp: '2026-10-13T20:58:12Z'
  },
  {
    stationId: 'in-ka-001',
    stationName: 'BESCOM Fast Charging Hub - KR Circle',
    isSensorConnected: true,
    ambientTempC: 27.8,
    cableTempC: 62.4, // elevated - above warning threshold
    inputVoltageV: 409.0,
    phaseCurrentA: 112.0,
    leakageCurrentMa: 16.5, // above 15mA warning
    smokeDetected: false,
    emergencyStopEngaged: false,
    telemetryHealth: 'WARNING',
    lastPingTimestamp: '2026-10-13T21:01:45Z'
  },
  {
    stationId: 'in-mh-004',
    stationName: 'Zeon Charging - Khalapur Food Plaza (MPEW)',
    isSensorConnected: true,
    ambientTempC: 33.1,
    cableTempC: 51.0,
    inputVoltageV: 418.0,
    phaseCurrentA: 142.5,
    leakageCurrentMa: 6.8,
    smokeDetected: false,
    emergencyStopEngaged: false,
    telemetryHealth: 'HEALTHY',
    lastPingTimestamp: '2026-10-13T20:59:30Z'
  },
  // Other stations that do NOT have sensor feeds connected:
  {
    stationId: 'in-dl-002',
    stationName: 'BEE-EESL Public EV Station - IGI Airport T3',
    isSensorConnected: false,
    telemetryHealth: 'UNLINKED'
  },
  {
    stationId: 'in-mh-001',
    stationName: 'Tata Power Superfast Hub - BKC G Block',
    isSensorConnected: false,
    telemetryHealth: 'UNLINKED'
  },
  {
    stationId: 'in-tn-003',
    stationName: 'Zeon Charging Hub - Shoolagiri HPCL Highway Oasis',
    isSensorConnected: false,
    telemetryHealth: 'UNLINKED'
  },
  {
    stationId: 'in-up-001',
    stationName: 'Statiq Hub - Noida Sector 62',
    isSensorConnected: false,
    telemetryHealth: 'UNLINKED'
  }
];
