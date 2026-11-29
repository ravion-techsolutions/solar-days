const DUTY_MULTIPLIER = 1.1;
const FAC_PER_UNIT = 0.2;
const ANNUAL_YIELD_KWH_PER_KWP = 1350;
const CO2_KG_PER_KWH = 0.82;

const RESIDENTIAL_TELESCOPIC_SLABS = [
  { upTo: 50, rate: 3.35, single: 50, three: 130 },
  { upTo: 100, rate: 4.25, single: 85, three: 175 },
  { upTo: 150, rate: 5.35, single: 105, three: 205 },
  { upTo: 200, rate: 7.2, single: 140, three: 215 },
  { upTo: 250, rate: 8.5, single: 160, three: 235 },
];

const RESIDENTIAL_NON_TELESCOPIC_SLABS = [
  { upTo: 300, rate: 6.75, single: 220, three: 240 },
  { upTo: 350, rate: 7.6, single: 240, three: 250 },
  { upTo: 400, rate: 7.95, single: 260, three: 260 },
  { upTo: 500, rate: 8.25, single: 285, three: 285 },
  { upTo: Infinity, rate: 9.2, single: 310, three: 310 },
];

const COMMERCIAL_RATE = 9.1;
const COMMERCIAL_FIXED_PER_KW = 85;

const allInRate = (rate) => rate * DUTY_MULTIPLIER + FAC_PER_UNIT;

const fixedCharge = (slab, phase) => (phase === 'three' ? slab.three : slab.single);

const assumedLoadKw = (phase) => (phase === 'three' ? 5 : 3);

function monthlyBillForUnits(units, systemType, phase, connectedLoadKw) {
  const safeUnits = Math.max(0, units);
  const loadKw = connectedLoadKw > 0 ? connectedLoadKw : assumedLoadKw(phase);

  if (systemType === 'commercial') {
    return safeUnits * allInRate(COMMERCIAL_RATE) + loadKw * COMMERCIAL_FIXED_PER_KW;
  }

  if (safeUnits <= 250) {
    let energyCharge = 0;
    let lowerUnits = 0;
    let matchedSlab = RESIDENTIAL_TELESCOPIC_SLABS[0];

    for (const slab of RESIDENTIAL_TELESCOPIC_SLABS) {
      const slice = Math.max(0, Math.min(safeUnits, slab.upTo) - lowerUnits);
      energyCharge += slice * slab.rate;
      lowerUnits = slab.upTo;
      matchedSlab = slab;
      if (safeUnits <= slab.upTo) break;
    }

    return (
      energyCharge * DUTY_MULTIPLIER +
      safeUnits * FAC_PER_UNIT +
      fixedCharge(matchedSlab, phase)
    );
  }

  const slab =
    RESIDENTIAL_NON_TELESCOPIC_SLABS.find((item) => safeUnits <= item.upTo) ??
    RESIDENTIAL_NON_TELESCOPIC_SLABS[RESIDENTIAL_NON_TELESCOPIC_SLABS.length - 1];

  return safeUnits * allInRate(slab.rate) + fixedCharge(slab, phase);
}

function unitsFromBill(billAmount, systemType, phase, connectedLoadKw) {
  const safeBill = Math.max(0, billAmount);

  if (systemType === 'commercial') {
    const loadKw = connectedLoadKw > 0 ? connectedLoadKw : assumedLoadKw(phase);
    return Math.max(0, (safeBill - loadKw * COMMERCIAL_FIXED_PER_KW) / allInRate(COMMERCIAL_RATE));
  }

  let energyCost = 0;
  let lowerUnits = 0;

  for (const slab of RESIDENTIAL_TELESCOPIC_SLABS) {
    const rate = allInRate(slab.rate);
    const bandCost = (slab.upTo - lowerUnits) * rate;

    if (safeBill <= energyCost + bandCost) {
      const units = lowerUnits + (safeBill - energyCost - fixedCharge(slab, phase)) / rate;
      return Math.max(0, units);
    }

    energyCost += bandCost;
    lowerUnits = slab.upTo;
  }

  for (const slab of RESIDENTIAL_NON_TELESCOPIC_SLABS) {
    const units = (safeBill - fixedCharge(slab, phase)) / allInRate(slab.rate);
    if (units > 250 && units <= slab.upTo) return units;
  }

  return Math.max(0, (safeBill - 310) / allInRate(9.2));
}

function maximumCapacityKwp(systemType, phase, connectedLoadKw) {
  const caps = [systemType === 'commercial' ? 100 : 20];

  if (phase === 'single') caps.push(10);
  if (phase === 'three') caps.push(100);
  if (connectedLoadKw > 0) caps.push(connectedLoadKw * 1.2);

  return Math.min(...caps);
}

export function calculateSolarSavings({
  billAmount,
  billingPeriod = 'monthly',
  systemType = 'residential',
  phase = 'auto',
  connectedLoadKw = 0,
  actualUnits = 0,
}) {
  const enteredBill = Math.max(0, Number(billAmount) || 0);
  const billingMonths = billingPeriod === 'bimonthly' ? 2 : 1;
  const customerType = systemType === 'commercial' ? 'commercial' : 'residential';
  const selectedPhase = ['single', 'three'].includes(phase) ? phase : 'auto';
  const loadKw = Math.max(0, Number(connectedLoadKw) || 0);
  const enteredUnits = Math.max(0, Number(actualUnits) || 0);

  const billBasedMonthlyUnits = unitsFromBill(enteredBill / billingMonths, customerType, selectedPhase, loadKw);
  const monthlyUnits = enteredUnits > 0 ? enteredUnits / billingMonths : billBasedMonthlyUnits;
  const annualUnits = monthlyUnits * 12;

  const targetOffset = customerType === 'commercial' ? 0.8 : 0.9;
  const rawCapacity = (annualUnits * targetOffset) / ANNUAL_YIELD_KWH_PER_KWP;
  const cappedCapacity = Math.min(rawCapacity, maximumCapacityKwp(customerType, selectedPhase, loadKw));
  const recommendedSystemKwp = Math.max(1, Math.ceil(cappedCapacity * 2) / 2);
  const annualGenerationKwh = recommendedSystemKwp * ANNUAL_YIELD_KWH_PER_KWP;

  const baselineMonthlyBill =
    enteredUnits > 0
      ? monthlyBillForUnits(monthlyUnits, customerType, selectedPhase, loadKw)
      : enteredBill / billingMonths;
  const baselineAnnualBill = baselineMonthlyBill * 12;

  const remainingMonthlyUnits = Math.max(0, monthlyUnits - annualGenerationKwh / 12);
  const postSolarMonthlyBill = Math.min(
    baselineMonthlyBill,
    monthlyBillForUnits(remainingMonthlyUnits, customerType, selectedPhase, loadKw),
  );
  const postSolarAnnualBill = postSolarMonthlyBill * 12;
  const annualSavings = Math.max(0, baselineAnnualBill - postSolarAnnualBill);

  const offsetPercent =
    annualUnits > 0 ? Math.min(100, Math.round((annualGenerationKwh / annualUnits) * 100)) : 0;

  return {
    monthlyUnits,
    annualUnits,
    baselineAnnualBill,
    postSolarAnnualBill,
    annualSavings,
    monthlySavings: annualSavings / 12,
    recommendedSystemKwp,
    annualGenerationKwh,
    monthlyGenerationKwh: annualGenerationKwh / 12,
    offsetPercent,
    annualCo2Tonnes: (annualGenerationKwh * CO2_KG_PER_KWH) / 1000,
    capacityCapped: rawCapacity > cappedCapacity,
    usedActualUnits: enteredUnits > 0,
  };
}

export const formatINR = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;

export const formatNumber = (value) => Math.round(value).toLocaleString('en-IN');
