import {
  ASSAM_DISTRICTS_GAZETTEER,
  ASSAM_REVENUE_CIRCLES_GAZETTEER,
  AssamDistrictMeta,
} from '../data/assamRevenueGazetteer';

export type BuyerGenderCategory = 'male' | 'female' | 'joint';

export interface AssamTransferDutyBreakdown {
  buyerCategory: BuyerGenderCategory;
  askingPriceINR: number;
  totalCircleValueINR: number;
  taxableConsiderationINR: number;
  stampDutyRatePercent: number;
  stampDutyAmountINR: number;
  registrationFeeRatePercent: number;
  registrationFeeAmountINR: number;
  legalDocAndEstampINR: number;
  totalGovernmentOutlayINR: number;
  totalEstimatedCashRequiredINR: number;
  circleRateComplianceNote: string;
}

/**
 * Computes official Assam stamp duty & registration charges per IGR Assam / e-Panjeeyan rules.
 * - Stamp Duty: Male 6.0%, Female 5.0% (1% women concession), Joint ~5.5%
 * - Registration Fee: 8.5% for property value > Rs 5,00,000; lower graded slab (2.0% indicative) <= Rs 5,00,000
 * - Taxable base: Higher of declared consideration or official Zonal Circle Rate
 */
export function calculateAssamTransferDuties(
  askingPriceINR: number,
  areaBigha: number,
  circleRatePerBighaINR: number,
  buyerCategory: BuyerGenderCategory = 'female',
  legalDocAndEstampINR = 15000
): AssamTransferDutyBreakdown {
  const safeAsking = Math.max(0, Math.round(askingPriceINR || 0));
  const safeArea = Math.max(0.01, Number(areaBigha) || 1);
  const safeCircleRate = Math.max(0, Math.round(circleRatePerBighaINR || 350000));

  const totalCircleValueINR = Math.round(safeArea * safeCircleRate);
  const taxableConsiderationINR = Math.max(safeAsking, totalCircleValueINR);

  const stampDutyRate =
    buyerCategory === 'female' ? 0.05 : buyerCategory === 'joint' ? 0.055 : 0.06;

  // IGR Assam statutory threshold: 8.5% above Rs 5 Lakh
  const registrationFeeRate = taxableConsiderationINR > 500000 ? 0.085 : 0.02;

  const stampDutyAmountINR = Math.round(taxableConsiderationINR * stampDutyRate);
  const registrationFeeAmountINR = Math.round(taxableConsiderationINR * registrationFeeRate);
  const totalGovernmentOutlayINR =
    stampDutyAmountINR + registrationFeeAmountINR + legalDocAndEstampINR;

  return {
    buyerCategory,
    askingPriceINR: safeAsking,
    totalCircleValueINR,
    taxableConsiderationINR,
    stampDutyRatePercent: Number((stampDutyRate * 100).toFixed(1)),
    stampDutyAmountINR,
    registrationFeeRatePercent: Number((registrationFeeRate * 100).toFixed(1)),
    registrationFeeAmountINR,
    legalDocAndEstampINR,
    totalGovernmentOutlayINR,
    totalEstimatedCashRequiredINR: safeAsking + totalGovernmentOutlayINR,
    circleRateComplianceNote:
      safeAsking < totalCircleValueINR
        ? 'Declared price is below Circle Value; IGR Assam levies Stamp Duty on the higher Circle Valuation.'
        : 'Taxable base aligns with Section 50C / IGR Assam Circle Valuation rules.',
  };
}

export interface UlpinValidationResult {
  ulpin: string;
  valid: boolean;
  stateCode: string;
  stateName: string;
  districtCircleCode: string;
  villageWardCode: string;
  plotSequenceCode: string;
  summary: string;
}

/**
 * Validates & parses a 14-character DILRMP ULPIN (Bhu-Aadhaar) for Assam (LGD State Code 18).
 */
export function validateAssamUlpin(ulpin?: string): UlpinValidationResult {
  const clean = String(ulpin || '').trim().toUpperCase();
  const isFourteen = /^[A-Z0-9]{14}$/.test(clean);
  const startsAssam = clean.startsWith('18');

  if (!isFourteen || !startsAssam) {
    return {
      ulpin: clean || 'NOT-SUPPLIED',
      valid: false,
      stateCode: clean.slice(0, 2) || '--',
      stateName: startsAssam ? 'Assam (LGD 18)' : 'Invalid / Non-Assam Prefix',
      districtCircleCode: clean.slice(2, 7) || '-----',
      villageWardCode: clean.slice(7, 11) || '----',
      plotSequenceCode: clean.slice(11, 14) || '---',
      summary: !clean
        ? 'ULPIN (14-digit Bhu-Aadhaar) not supplied yet.'
        : 'Format check failed: Assam DILRMP ULPIN requires 14 alphanumeric characters starting with LGD state code 18.',
    };
  }

  return {
    ulpin: clean,
    valid: true,
    stateCode: '18',
    stateName: 'Assam (LGD Code 18)',
    districtCircleCode: clean.slice(2, 7),
    villageWardCode: clean.slice(7, 11),
    plotSequenceCode: clean.slice(11, 14),
    summary: `Valid 14-digit Assam Bhu-Aadhaar (LGD 18 · Circle Segment ${clean.slice(2, 7)} · Plot ${clean.slice(11, 14)}).`,
  };
}

export interface StatutoryTransferCheck {
  district: string;
  circleOrVillage: string;
  districtMeta: AssamDistrictMeta | null;
  pattaClass: string;
  isAnnualEksonaPatta: boolean;
  isChapterXBeltOrCouncil: boolean;
  sixthScheduleCouncil: string | null;
  transferabilityStatus: 'TRANSFERRABLE_WITH_NOC' | 'RESTRICTED_CHAPTER_X' | 'BLOCKED_ANNUAL_PATTA' | 'REQUIRES_REVIEW';
  headline: string;
  explanation: string;
  requiredClearances: string[];
  floodHazardTier: AssamDistrictMeta['floodHazardTier'];
  floodHazardSummary: string;
}

/**
 * Evaluates statutory transferability under Assam Land & Revenue Regulation 1886 (Chapter X, Section 164),
 * Sixth Schedule Council rules, and Mission Basundhara 3.0 Patta conversion criteria.
 */
export function evaluateAssamStatutoryEligibility(
  districtName: string,
  villageOrCircle: string,
  pattaType = 'Periodic Patta (Khiraj Myadi)'
): StatutoryTransferCheck {
  const dNorm = (districtName || '').trim().toLowerCase();
  const cNorm = (villageOrCircle || '').trim().toLowerCase();
  const pNorm = (pattaType || '').trim().toLowerCase();

  const districtMeta =
    ASSAM_DISTRICTS_GAZETTEER.find(
      (d) =>
        d.name.toLowerCase() === dNorm ||
        d.name.toLowerCase().includes(dNorm) ||
        dNorm.includes(d.name.toLowerCase())
    ) || null;

  const matchingCircle = ASSAM_REVENUE_CIRCLES_GAZETTEER.find(
    (c) =>
      (!districtMeta || c.district === districtMeta.name) &&
      (c.circle.toLowerCase() === cNorm || cNorm.includes(c.circle.toLowerCase()))
  );

  const isAnnualEksona =
    pNorm.includes('annual') || pNorm.includes('eksona') || pNorm.includes('একচনা');

  const isBeltCircleMatch =
    Boolean(matchingCircle?.isChapterXOrProtectedArea) ||
    Boolean(
      districtMeta?.chapterXBeltCirclesSample.some((bc) =>
        cNorm.includes(bc.split(' ')[0].toLowerCase())
      )
    );

  const isSixthSchedule = Boolean(districtMeta?.sixthScheduleCouncil);
  const isChapterXBeltOrCouncil = isSixthSchedule || isBeltCircleMatch;

  const clearances: string[] = [
    'Certified Jamabandi (RoR) & Chitha extract via Dharitree / Sewa Setu',
    'Sub-Registrar Non-Encumbrance Certificate (NEC)',
  ];

  let transferabilityStatus: StatutoryTransferCheck['transferabilityStatus'] =
    'TRANSFERRABLE_WITH_NOC';
  let headline = 'Transferable via Standard Assam Sale NOC & e-Panjeeyan';
  let explanation =
    'Periodic Patta (Khiraj Myadi) outside notified Sixth Schedule / Tribal Belt blocks. Standard Revenue Circle Sale NOC and Sub-Registrar registration apply.';

  if (isAnnualEksona) {
    transferabilityStatus = 'BLOCKED_ANNUAL_PATTA';
    headline = 'Annual Patta (Eksona): Conversion Required Before Sale';
    explanation =
      'Under ALRR 1886 and Mission Basundhara guidelines, Annual (Eksona) Patta grants yearly lease rights without permanent heritable transfer rights. Must be converted to Periodic Patta via premium settlement before sale.';
    clearances.unshift('Mission Basundhara Conversion from Annual (Eksona) to Periodic Patta');
  } else if (isChapterXBeltOrCouncil) {
    transferabilityStatus = 'RESTRICTED_CHAPTER_X';
    headline = isSixthSchedule
      ? `Sixth Schedule Jurisdiction (${districtMeta?.sixthScheduleCouncil})`
      : 'Chapter X Tribal Belt / Block Transfer Screening';
    explanation =
      'Under Section 164 of the Assam Land & Revenue Regulation, 1886, land held by Protected Classes in Tribal Belts/Blocks or Autonomous Councils cannot be transferred to non-protected buyers without prior Deputy Commissioner / Council sanction.';
    clearances.unshift('Protected Class Status Proof OR Prior Deputy Commissioner (DC) Sanction under Sec. 164 ALRR');
  } else {
    clearances.push('Deputy Commissioner Sale NOC via Sewa Setu');
  }

  return {
    district: districtMeta?.name || districtName,
    circleOrVillage: matchingCircle?.circle || villageOrCircle,
    districtMeta,
    pattaClass: pattaType,
    isAnnualEksonaPatta: isAnnualEksona,
    isChapterXBeltOrCouncil,
    sixthScheduleCouncil: districtMeta?.sixthScheduleCouncil || null,
    transferabilityStatus,
    headline,
    explanation,
    requiredClearances: clearances,
    floodHazardTier: districtMeta?.floodHazardTier || 'Moderate',
    floodHazardSummary:
      districtMeta?.floodHazardSummary ||
      'Regional Brahmaputra/Barak seasonal drainage review advised.',
  };
}

export interface HedonicValuationResult {
  circleValueTotalINR: number;
  estimatedFairValueINR: number;
  fairCorridorMinINR: number;
  fairCorridorMaxINR: number;
  askingPriceINR: number;
  askingDeviationPercent: number;
  verdict: 'Within Fair Corridor' | 'Premium Above Model' | 'Discounted Below Corridor';
  drivers: Array<{
    factor: string;
    adjustmentPercent: number;
    rationale: string;
  }>;
}

/**
 * Spatial Hedonic Pricing Model (HPM) for Assam land appraisal.
 * Grounds fair market estimates against statutory Circle Value using accessibility,
 * flood hazard topography, land classification, and statutory transferability.
 */
export function calculateSpatialHedonicValuation(params: {
  areaBigha: number;
  circleRatePerBighaINR: number;
  askingPriceINR: number;
  landType?: string;
  highwayDistanceKm?: number;
  floodHazardTier?: AssamDistrictMeta['floodHazardTier'];
  isChapterXOrAnnual?: boolean;
}): HedonicValuationResult {
  const area = Math.max(0.05, params.areaBigha || 1);
  const circleRate = Math.max(50000, params.circleRatePerBighaINR || 400000);
  const circleValueTotalINR = Math.round(area * circleRate);

  const drivers: HedonicValuationResult['drivers'] = [];
  let totalMultiplier = 1.0;

  // 1. Accessibility / Highway Proximity Factor (Hedonic spatial driver)
  const hwKm = params.highwayDistanceKm ?? 1.2;
  let hwAdj = 0.08;
  let hwNote = 'Moderate regional road connectivity';
  if (hwKm <= 0.8) {
    hwAdj = 0.24;
    hwNote = `Prime National Highway corridor frontage (${hwKm} km to NH artery)`;
  } else if (hwKm <= 2.5) {
    hwAdj = 0.14;
    hwNote = `Close arterial feeder access (${hwKm} km from major highway)`;
  }
  totalMultiplier += hwAdj;
  drivers.push({
    factor: 'Spatial Highway Accessibility (GIS)',
    adjustmentPercent: Math.round(hwAdj * 100),
    rationale: hwNote,
  });

  // 2. Flood Hazard & Topographical Resilience Factor (NRSC / ASDMA)
  const tier = params.floodHazardTier || 'Moderate';
  let floodAdj = 0.02;
  if (tier === 'Low' || tier === 'Low-Moderate') floodAdj = 0.10;
  else if (tier === 'Moderate-High') floodAdj = -0.04;
  else if (tier === 'High' || tier === 'Very High') floodAdj = -0.10;
  totalMultiplier += floodAdj;
  drivers.push({
    factor: `Topography & ASDMA Flood Tier (${tier})`,
    adjustmentPercent: Math.round(floodAdj * 100),
    rationale:
      floodAdj >= 0
        ? 'High-terrace / low inundation frequency supports residential & commercial construction'
        : 'Seasonal Brahmaputra floodplain risk reduces immediate buildable capital premium',
  });

  // 3. Structural Land Classification Factor
  const lt = (params.landType || 'Agricultural Land').toLowerCase();
  let lcAdj = 0.04;
  if (lt.includes('commercial')) lcAdj = 0.22;
  else if (lt.includes('residential') || lt.includes('homestead')) lcAdj = 0.14;
  else if (lt.includes('tea')) lcAdj = 0.06;
  totalMultiplier += lcAdj;
  drivers.push({
    factor: 'Revenue Land Classification Utility',
    adjustmentPercent: Math.round(lcAdj * 100),
    rationale: `Assam revenue class utility factor for ${params.landType || 'Agricultural Land'}`,
  });

  // 4. Statutory Liquidity Factor (Chapter X / Annual Patta)
  const statAdj = params.isChapterXOrAnnual ? -0.12 : 0.05;
  totalMultiplier += statAdj;
  drivers.push({
    factor: 'Statutory Transferability & Clear Title Liquidity',
    adjustmentPercent: Math.round(statAdj * 100),
    rationale: params.isChapterXOrAnnual
      ? 'Restricted transfer rules (Chapter X / Eksona conversion) narrow buyer eligibility'
      : 'Periodic Patta unrestricted transferability increases institutional buyer liquidity',
  });

  const estimatedFairValueINR = Math.round(circleValueTotalINR * Math.max(0.75, totalMultiplier));
  const fairCorridorMinINR = Math.round(estimatedFairValueINR * 0.88);
  const fairCorridorMaxINR = Math.round(estimatedFairValueINR * 1.12);

  const asking = Math.max(1, params.askingPriceINR || estimatedFairValueINR);
  const askingDeviationPercent = Math.round(
    ((asking - estimatedFairValueINR) / estimatedFairValueINR) * 100
  );

  let verdict: HedonicValuationResult['verdict'] = 'Within Fair Corridor';
  if (asking > fairCorridorMaxINR) verdict = 'Premium Above Model';
  else if (asking < fairCorridorMinINR) verdict = 'Discounted Below Corridor';

  return {
    circleValueTotalINR,
    estimatedFairValueINR,
    fairCorridorMinINR,
    fairCorridorMaxINR,
    askingPriceINR: asking,
    askingDeviationPercent,
    verdict,
    drivers,
  };
}
