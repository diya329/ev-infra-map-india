import { CostParameters } from '../types';

export const DEFAULT_COST_PARAMETERS: CostParameters = {
  acSlow3kWCost: 45000,
  acFast22kWCost: 125000,
  dcFast60kWCost: 950000,
  dcUltraFast120kWCost: 2200000,
  transformerAndGridConnCost: 450000,
  civilWorksCost: 220000,
  annualMaintenancePercent: 8,
  landLeaseCostPerYear: 180000
};

export interface StationBudgetConfig {
  acSlowCount: number;
  acFastCount: number;
  dcFast60kWCount: number;
  dcUltraFast120kWCount: number;
  needsDedicatedTransformer: boolean;
  needsCivilWorks: boolean;
  yearsOfOperation: number;
  subsidyPercentage: number; // e.g. 30% under PM E-DRIVE
  expectedDailyUtilizationHours: number; // e.g. 5 hours
  commercialTariffInrPerKwh: number;     // e.g. ₹16.00
  powerCostInrPerKwh: number;            // e.g. ₹8.50 DISCOM supply
}

export interface BudgetEstimationResult {
  hardwareCapexInr: number;
  gridAndCivilCapexInr: number;
  grossCapexInr: number;
  subsidyOffsetInr: number;
  netCapexInr: number;
  annualOpexInr: number;
  tenYearLifecycleCostInr: number;
  estimatedAnnualGrossRevenueInr: number;
  estimatedAnnualGrossMarginInr: number;
  estimatedPaybackYears: number;
}

export function calculateStationBudget(
  config: StationBudgetConfig,
  costs: CostParameters = DEFAULT_COST_PARAMETERS
): BudgetEstimationResult {
  const hardwareCapex = 
    config.acSlowCount * costs.acSlow3kWCost +
    config.acFastCount * costs.acFast22kWCost +
    config.dcFast60kWCount * costs.dcFast60kWCost +
    config.dcUltraFast120kWCount * costs.dcUltraFast120kWCost;

  const gridCost = config.needsDedicatedTransformer ? costs.transformerAndGridConnCost : 0;
  const civilCost = config.needsCivilWorks ? costs.civilWorksCost : 0;
  const gridAndCivilCapex = gridCost + civilCost;

  const grossCapex = hardwareCapex + gridAndCivilCapex;
  // Subsidy usually covers hardware CapEx up to approved ceiling
  const subsidyOffset = Math.round(hardwareCapex * (config.subsidyPercentage / 100));
  const netCapex = Math.max(0, grossCapex - subsidyOffset);

  const annualOpex = Math.round((hardwareCapex * (costs.annualMaintenancePercent / 100)) + costs.landLeaseCostPerYear);
  const tenYearLifecycleCost = netCapex + (annualOpex * 10);

  // Revenue modeling
  const totalStationKw = 
    config.acSlowCount * 3.3 +
    config.acFastCount * 22 +
    config.dcFast60kWCount * 60 +
    config.dcUltraFast120kWCount * 120;

  // Assuming average power draw during utilization is 70% of peak rating
  const dailyKwhDispensed = totalStationKw * 0.70 * config.expectedDailyUtilizationHours;
  const annualKwhDispensed = dailyKwhDispensed * 365;

  const annualRevenue = annualKwhDispensed * config.commercialTariffInrPerKwh;
  const annualEnergyCost = annualKwhDispensed * config.powerCostInrPerKwh;
  const annualGrossMargin = annualRevenue - annualEnergyCost - annualOpex;

  const paybackYears = annualGrossMargin > 0 ? (netCapex / annualGrossMargin) : 99;

  return {
    hardwareCapexInr: hardwareCapex,
    gridAndCivilCapexInr: gridAndCivilCapex,
    grossCapexInr: grossCapex,
    subsidyOffsetInr: subsidyOffset,
    netCapexInr: netCapex,
    annualOpexInr: annualOpex,
    tenYearLifecycleCostInr: tenYearLifecycleCost,
    estimatedAnnualGrossRevenueInr: Math.round(annualRevenue),
    estimatedAnnualGrossMarginInr: Math.round(annualGrossMargin),
    estimatedPaybackYears: parseFloat(paybackYears.toFixed(1))
  };
}
