import { RecommendationSite } from '../types';

export const CANDIDATE_RECOMMENDATIONS: RecommendationSite[] = [
  {
    id: 'rec-001',
    candidateName: 'Gooty Junction Inter-State Highway Hub (NH-44)',
    district: 'Anantapur',
    state: 'Andhra Pradesh',
    coordinates: [15.1167, 77.6333],
    priorityScore: 94,
    urgency: 'HIGH',
    rationale: 'Critical 64 km charging blackout stretch along the vital North-South freight & passenger corridor between Hyderabad and Bengaluru. High long-distance EV traffic with 0 fast DC chargers currently active.',
    factorScores: {
      evRegistrationDensity: 68,
      chargerDeficit: 98,
      highwayTrafficWeight: 95,
      gridProximityFeasibility: 85,
      commercialFootfall: 75
    },
    recommendedChargerMix: {
      dcFast60kW: 2,
      dcUltraFast120kW: 2,
      acType2: 2
    },
    estimatedInvestmentInrLakhs: 72.5,
    dataSources: ['NHAI Toll Volume Reports', 'VAHAN 4.0 Inter-State Transit Data', 'OpenStreetMap Highway Tagging'],
    limitations: 'Local DISCOM (APCPDCL) 250kVA dedicated transformer line connection sanction required; land allotment adjacent to NHAI toll plaza pending.'
  },
  {
    id: 'rec-002',
    candidateName: 'Bajna Toll Interchange Rest Area (Yamuna Expressway KM 68)',
    district: 'Mathura',
    state: 'Uttar Pradesh',
    coordinates: [27.9124, 77.5841],
    priorityScore: 91,
    urgency: 'HIGH',
    rationale: 'Eliminates 42 km charging gap between Jewar airport exit and Mathura plaza. High EV taxi fleet and weekend private inter-city trips between Delhi NCR and Agra/Lucknow.',
    factorScores: {
      evRegistrationDensity: 74,
      chargerDeficit: 92,
      highwayTrafficWeight: 96,
      gridProximityFeasibility: 80,
      commercialFootfall: 88
    },
    recommendedChargerMix: {
      dcFast60kW: 2,
      dcUltraFast120kW: 2,
      acType2: 4
    },
    estimatedInvestmentInrLakhs: 78.0,
    dataSources: ['YEIDA Traffic Census 2024', 'BEE Public Charging Register', 'Parivahan Commercial Permits'],
    limitations: 'Commercial space concession agreement with YEIDA required; 11kV feeder line exists 600m from site.'
  },
  {
    id: 'rec-003',
    candidateName: 'Kanpur-Unnao Industrial Bypass (NH-19 / AH1)',
    district: 'Kanpur Nagar',
    state: 'Uttar Pradesh',
    coordinates: [26.4677, 80.3498],
    priorityScore: 89,
    urgency: 'HIGH',
    rationale: 'High concentration of registered commercial 3W and light freight EVs in Kanpur-Unnao belt (12,400+ units) with severe deficit of dedicated public high-power hubs.',
    factorScores: {
      evRegistrationDensity: 94,
      chargerDeficit: 90,
      highwayTrafficWeight: 84,
      gridProximityFeasibility: 90,
      commercialFootfall: 82
    },
    recommendedChargerMix: {
      dcFast60kW: 3,
      dcUltraFast120kW: 1,
      acType2: 4
    },
    estimatedInvestmentInrLakhs: 84.0,
    dataSources: ['VAHAN 4.0 UP-78 RTO Registrations', 'KESCO Feeder Grid Map', 'Open Government Data Platform'],
    limitations: 'Peak-hour industrial feeder load constraints during summer; battery energy storage buffer recommended.'
  },
  {
    id: 'rec-004',
    candidateName: 'Dharuhera Industrial Logistics Gateway (NH-48 KM 70)',
    district: 'Rewari',
    state: 'Haryana',
    coordinates: [28.2045, 76.7932],
    priorityScore: 87,
    urgency: 'HIGH',
    rationale: 'Fills the 34.5 km service gap on Delhi-Jaipur highway while serving intense automotive manufacturing logistics fleets (e-trucks and employee shuttle e-buses).',
    factorScores: {
      evRegistrationDensity: 82,
      chargerDeficit: 86,
      highwayTrafficWeight: 92,
      gridProximityFeasibility: 92,
      commercialFootfall: 78
    },
    recommendedChargerMix: {
      dcFast60kW: 2,
      dcUltraFast120kW: 2,
      acType2: 2
    },
    estimatedInvestmentInrLakhs: 74.0,
    dataSources: ['Haryana Roadways Corridor Audits', 'VAHAN Commercial Vehicle Records', 'Statiq Fleet Density Data'],
    limitations: 'Civil construction must comply with NHAI setback boundaries.'
  },
  {
    id: 'rec-005',
    candidateName: 'Pallikonda Toll Plaza Hub (NH-48 Vellore-Ranipet)',
    district: 'Vellore',
    state: 'Tamil Nadu',
    coordinates: [12.9102, 78.9814],
    priorityScore: 85,
    urgency: 'MEDIUM',
    rationale: 'Bridges the 46.5 km gap on Bengaluru-Chennai artery. Vellore district has over 14,000 registered 2W/4W EVs but lacks high-throughput highway fast charging.',
    factorScores: {
      evRegistrationDensity: 78,
      chargerDeficit: 85,
      highwayTrafficWeight: 90,
      gridProximityFeasibility: 88,
      commercialFootfall: 81
    },
    recommendedChargerMix: {
      dcFast60kW: 2,
      dcUltraFast120kW: 1,
      acType2: 4
    },
    estimatedInvestmentInrLakhs: 66.0,
    dataSources: ['TANGEDCO Sub-station GIS', 'VAHAN TN-23 RTO Records', 'OpenStreetMap Route Survey'],
    limitations: 'Sub-station capacity verified, awaiting NHAI highway way-leave clearance.'
  },
  {
    id: 'rec-006',
    candidateName: 'Patna AIIMS Phulwari Sharif Transit Hub',
    district: 'Patna',
    state: 'Bihar',
    coordinates: [25.5678, 85.0682],
    priorityScore: 83,
    urgency: 'MEDIUM',
    rationale: 'High e-rickshaw (18,000+ units) and e-ambulance transit hub in western Patna. Extreme charger-to-EV deficit (>200 EVs per charger in Bihar).',
    factorScores: {
      evRegistrationDensity: 96,
      chargerDeficit: 99,
      highwayTrafficWeight: 72,
      gridProximityFeasibility: 76,
      commercialFootfall: 90
    },
    recommendedChargerMix: {
      dcFast60kW: 2,
      dcUltraFast120kW: 0,
      acType2: 6
    },
    estimatedInvestmentInrLakhs: 52.0,
    dataSources: ['BREDA Master Plan 2024', 'VAHAN BR-01 RTO Filings', 'Municipal Corporation GIS'],
    limitations: 'High land lease rates around hospital complex; municipal public land earmarking needed.'
  }
];
