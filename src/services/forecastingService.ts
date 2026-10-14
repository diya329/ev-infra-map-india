import { ForecastScenario } from '../types';

export interface ForecastModelParams {
  annualGrowthRatePercent: number; // e.g. 35%
  targetEvsPerCharger: number;     // e.g. 20 EVs per charger
  dcFastMixPercent: number;        // e.g. 30%
  capexPerChargerAvgInrLakhs: number; // blended average (DC + AC) e.g. 8 Lakhs
  avgDailyKm: number;              // e.g. 40 km
  kwhPerKm: number;                // e.g. 0.15 kWh/km
}

export const DEFAULT_FORECAST_PARAMS: ForecastModelParams = {
  annualGrowthRatePercent: 32,
  targetEvsPerCharger: 25,
  dcFastMixPercent: 30,
  capexPerChargerAvgInrLakhs: 7.5,
  avgDailyKm: 38,
  kwhPerKm: 0.16
};

export function calculateForecasts(
  baseYear: number = 2025,
  baseEvStock: number = 2378000,
  baseChargers: number = 21500, // estimated total across India
  params: ForecastModelParams = DEFAULT_FORECAST_PARAMS
): ForecastScenario[] {
  const years = [2025, 2026, 2027, 2028, 2029, 2030];
  const scenarios: ForecastScenario[] = [];

  let currentStock = baseEvStock;
  let currentChargers = baseChargers;

  for (const year of years) {
    if (year > baseYear) {
      currentStock = Math.round(currentStock * (1 + params.annualGrowthRatePercent / 100));
      // Organic installation pace ~18% per year
      currentChargers = Math.round(currentChargers * 1.18);
    }

    const neededChargers = Math.round(currentStock / params.targetEvsPerCharger);
    const gap = Math.max(0, neededChargers - currentChargers);

    // Energy calculations
    const annualKmTotal = currentStock * params.avgDailyKm * 365;
    const annualGwh = (annualKmTotal * params.kwhPerKm) / 1_000_000;
    // Peak MW demand assuming 15% coincidence factor during peak charging hours
    const gridDemandMw = Math.round((neededChargers * (params.dcFastMixPercent * 60 + (100 - params.dcFastMixPercent) * 11) / 1000) * 0.22);
    // Investment required in Crores (1 Crore = 100 Lakhs)
    const investmentCrores = Math.round((gap * params.capexPerChargerAvgInrLakhs) / 100);

    scenarios.push({
      year,
      evStockProjected: currentStock,
      chargersNeededTarget: neededChargers,
      chargersProjectedExisting: currentChargers,
      gapChargers: gap,
      gridDemandMw,
      annualEnergyRequirementGwh: Math.round(annualGwh),
      estimatedInvestmentCrores: investmentCrores
    });
  }

  return scenarios;
}
