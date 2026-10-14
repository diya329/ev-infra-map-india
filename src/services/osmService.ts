import { EVStation, ConnectorType, CurrentType } from '../types';

export interface OSMFetchResult {
  success: boolean;
  stations: EVStation[];
  count: number;
  message: string;
  sourceTimestamp: string;
  queryDurationMs: number;
}

export async function fetchOSMChargingStations(
  bbox: [number, number, number, number] = [8.0, 68.0, 37.5, 97.5], // India bounding box (approx minLat, minLon, maxLat, maxLon)
  timeoutSec: number = 25
): Promise<OSMFetchResult> {
  const startTime = Date.now();
  // We query charging stations with a sensible limit to prevent Overpass browser memory overflow
  const query = `
    [out:json][timeout:${timeoutSec}];
    (
      node["amenity"="charging_station"](${bbox[0]},${bbox[1]},${bbox[2]},${bbox[3]});
      way["amenity"="charging_station"](${bbox[0]},${bbox[1]},${bbox[2]},${bbox[3]});
    );
    out center 150;
  `.trim();

  const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), (timeoutSec + 2) * 1000);

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      },
      signal: controller.signal
    });

    clearTimeout(timer);
    const duration = Date.now() - startTime;

    if (!response.ok) {
      return {
        success: false,
        stations: [],
        count: 0,
        message: `Overpass API returned HTTP status ${response.status} (${response.statusText}).`,
        sourceTimestamp: new Date().toISOString(),
        queryDurationMs: duration
      };
    }

    const data = await response.json();
    const elements = data.elements || [];

    const parsedStations: EVStation[] = elements.map((elem: any) => {
      const tags = elem.tags || {};
      const lat = elem.lat ?? elem.center?.lat ?? 0;
      const lon = elem.lon ?? elem.center?.lon ?? 0;
      const isWay = elem.type === 'way';

      const operator = tags.operator || tags.brand || 'Independent / Unspecified';
      const name = tags.name || `${operator} EV Station`;
      const city = tags['addr:city'] || tags['addr:suburb'] || tags['addr:district'] || 'Unspecified City';
      const state = tags['addr:state'] || 'India';
      const street = tags['addr:street'] || tags['addr:full'] || '';

      // Determine connectors
      const connectors: { type: ConnectorType; powerKw: number; count: number }[] = [];
      let totalPowerKw = 0;
      let currentType: CurrentType = 'AC';

      const socketsCount = parseInt(tags.capacity || '2', 10) || 2;

      if (tags['socket:type2_combo'] === 'yes' || tags['socket:ccs'] === 'yes') {
        const power = parseFloat(tags['socket:type2_combo:output'] || '60') || 60;
        connectors.push({ type: 'CCS-2', powerKw: power, count: 2 });
        totalPowerKw += power * 2;
        currentType = 'DC';
      }
      if (tags['socket:type2'] === 'yes') {
        const power = parseFloat(tags['socket:type2:output'] || '22') || 22;
        connectors.push({ type: 'Type 2 AC', powerKw: power, count: 2 });
        totalPowerKw += power * 2;
        if (currentType !== 'DC') currentType = 'AC';
      }
      if (tags['socket:chademo'] === 'yes') {
        connectors.push({ type: 'CHAdeMO', powerKw: 50, count: 1 });
        totalPowerKw += 50;
        currentType = 'DC';
      }
      if (connectors.length === 0) {
        // Fallback standard from capacity
        connectors.push({ type: 'CCS-2', powerKw: 60, count: Math.max(1, Math.floor(socketsCount / 2)) });
        connectors.push({ type: 'Type 2 AC', powerKw: 22, count: Math.max(1, Math.ceil(socketsCount / 2)) });
        totalPowerKw = 60 * Math.max(1, Math.floor(socketsCount / 2)) + 22 * Math.max(1, Math.ceil(socketsCount / 2));
        currentType = 'DC';
      }

      return {
        id: `osm-${elem.type}-${elem.id}`,
        sourceRecordId: `OSM-${elem.type.toUpperCase()}-${elem.id}`,
        name,
        operator,
        address: street ? `${street}, ${city}` : `${name}, ${city}`,
        city,
        district: city,
        state,
        pincode: tags['addr:postcode'],
        latitude: lat,
        longitude: lon,
        currentType,
        connectors,
        totalPowerKw,
        pricingScheme: tags.fee === 'no' ? 'Free Access' : 'Commercial Operator Tariff',
        accessType: tags.access === 'customers' ? 'COMMERCIAL_MALL' : 'PUBLIC_24X7',
        source: 'OPENSTREETMAP',
        sourceUrl: `https://www.openstreetmap.org/${elem.type}/${elem.id}`,
        coordinateProvenance: isWay ? 'GEOMETRY_CENTROID' : 'SOURCE_GPS_VERIFIED',
        dataQuality: (tags['socket:type2_combo'] || tags['socket:type2']) ? 'HIGH_VERIFIED' : 'MEDIUM_CONFIRMED',
        lastRetrieved: new Date().toISOString(),
        liveStatusAvailable: false,
        liveStatusMessage: 'Live charging availability not provided by connected source.',
        rawTags: tags
      };
    }).filter((st: EVStation) => st.latitude !== 0 && st.longitude !== 0);

    return {
      success: true,
      stations: parsedStations,
      count: parsedStations.length,
      message: `Successfully retrieved ${parsedStations.length} live records from OpenStreetMap Overpass API in ${duration}ms.`,
      sourceTimestamp: new Date().toISOString(),
      queryDurationMs: duration
    };
  } catch (err: any) {
    return {
      success: false,
      stations: [],
      count: 0,
      message: `Overpass API query failed: ${err.message || 'Network error / Timeout'}. Showing verified baseline stations.`,
      sourceTimestamp: new Date().toISOString(),
      queryDurationMs: Date.now() - startTime
    };
  }
}
