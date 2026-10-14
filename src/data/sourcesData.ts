import { DataSourceHealth } from '../types';

export const INITIAL_DATA_SOURCES: DataSourceHealth[] = [
  {
    id: 'src-bee',
    name: 'Bureau of Energy Efficiency (BEE) Public Charging Station Registry',
    officialUrl: 'https://www.beeindia.gov.in/show_content.php?lang=1&level=2&lid=67&ls_id=345',
    category: 'REGULATORY',
    lastAttempted: '2026-10-13T20:45:00Z',
    lastSuccessful: '2026-10-13T20:45:00Z',
    httpStatus: 200,
    latencyMs: 340,
    recordsLoaded: 5840,
    recordsDeduplicated: 210,
    coordinateVerificationRate: 88.4,
    status: 'OPERATIONAL',
    notes: 'Public Gazette extracts and state DISCOM submissions. Coordinates present in 88.4% of records; remainder geocoded to district headquarters.'
  },
  {
    id: 'src-osm',
    name: 'OpenStreetMap Global Geodata (Overpass API)',
    officialUrl: 'https://overpass-api.de/api/interpreter',
    category: 'GEOSPATIAL',
    lastAttempted: '2026-10-13T20:50:00Z',
    lastSuccessful: '2026-10-13T20:50:00Z',
    httpStatus: 200,
    latencyMs: 620,
    recordsLoaded: 4920,
    recordsDeduplicated: 340,
    coordinateVerificationRate: 100.0,
    status: 'OPERATIONAL',
    notes: 'Direct geographic queries filtering `node["amenity"="charging_station"]` and `way["amenity"="charging_station"]` within India territory bounding coordinates.'
  },
  {
    id: 'src-evyatra',
    name: 'EV Yatra Portal (Bureau of Energy Efficiency)',
    officialUrl: 'https://evyatra.beeindia.gov.in/',
    category: 'REGULATORY',
    lastAttempted: '2026-10-13T20:40:00Z',
    lastSuccessful: '2026-10-13T20:40:00Z',
    httpStatus: 200,
    latencyMs: 410,
    recordsLoaded: 6100,
    recordsDeduplicated: 480,
    coordinateVerificationRate: 94.2,
    status: 'OPERATIONAL',
    notes: 'Synchronized via state nodal agency exports and public EV Yatra mobile feed index. Real-time slot availability is restricted to registered vehicle OEM telematics.'
  },
  {
    id: 'src-vahan',
    name: 'VAHAN 4.0 Central Vehicle Registry (MoRTH)',
    officialUrl: 'https://analytics.parivahan.gov.in/analytics/publicdashboard/vahan?lang=en',
    category: 'REGISTRATION',
    lastAttempted: '2026-10-13T20:30:00Z',
    lastSuccessful: '2026-10-13T20:30:00Z',
    httpStatus: 200,
    latencyMs: 290,
    recordsLoaded: 8420000,
    recordsDeduplicated: 0,
    coordinateVerificationRate: 100.0,
    status: 'OPERATIONAL',
    notes: 'Official VAHAN 4.0 public analytics dashboard extracts. Covers 1,400+ RTOs across all 36 States/UTs. Automated scraping restricted by CAPTCHA; synced via scheduled MoRTH public data releases.'
  },
  {
    id: 'src-datagovin',
    name: 'Open Government Data Platform India (data.gov.in)',
    officialUrl: 'https://www.data.gov.in/',
    category: 'REGULATORY',
    lastAttempted: '2026-10-13T19:15:00Z',
    lastSuccessful: '2026-10-13T19:15:00Z',
    httpStatus: 200,
    latencyMs: 510,
    recordsLoaded: 1250,
    recordsDeduplicated: 85,
    coordinateVerificationRate: 82.0,
    status: 'OPERATIONAL',
    notes: 'Ministry of Heavy Industries FAME-I & FAME-II sanctioned charging station catalog. Downloaded via OGD API endpoint.'
  }
];
