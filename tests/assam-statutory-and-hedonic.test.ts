import { describe, it, expect } from 'vitest';
import {
  ASSAM_DISTRICTS_GAZETTEER,
  ASSAM_REVENUE_CIRCLES_GAZETTEER,
} from '../src/data/assamRevenueGazetteer';
import {
  calculateAssamTransferDuties,
  validateAssamUlpin,
  evaluateAssamStatutoryEligibility,
  calculateSpatialHedonicValuation,
} from '../src/utils/assamStatutoryRules';
import { resolveAssamCoordinates } from '../src/services/assamGeoService';
import {
  calculateFloodHazardProfile,
  getAuthoritativeGeoIntelligence,
} from '../server/geoIntelligenceService.mjs';

describe('Assam Statutory Governance, Gazetteer Datasets & Hedonic Model', () => {
  it('loads all 33 Assam districts and 152 sub-district revenue circles with LGD State Code 18', () => {
    expect(ASSAM_DISTRICTS_GAZETTEER).toHaveLength(33);
    expect(ASSAM_REVENUE_CIRCLES_GAZETTEER).toHaveLength(152);
    expect(ASSAM_DISTRICTS_GAZETTEER.every((d) => d.stateLgdCode === '18')).toBe(true);
  });

  it('resolves coordinates for circles outside the initial pilot list using the 152-circle gazetteer', () => {
    const resolved = resolveAssamCoordinates(undefined, undefined, 'Mankachar', 'South Salmara Mancachar');
    expect(resolved.isValid).toBe(true);
    expect(resolved.locationAccuracy).toBe('approximate_village');
    expect(resolved.latitude).toBeGreaterThan(25.0);
    expect(resolved.longitude).toBeLessThan(91.0);
  });

  it('computes accurate IGR Assam Stamp Duty (5% female / 6% male) and 8.5% Registration Fee (> Rs 5L)', () => {
    const female = calculateAssamTransferDuties(1800000, 2.5, 680000, 'female', 15000);
    expect(female.stampDutyRatePercent).toBe(5);
    expect(female.registrationFeeRatePercent).toBe(8.5);
    expect(female.taxableConsiderationINR).toBe(1800000);
    expect(female.stampDutyAmountINR).toBe(90000);
    expect(female.registrationFeeAmountINR).toBe(153000);

    const male = calculateAssamTransferDuties(1800000, 2.5, 680000, 'male', 15000);
    expect(male.stampDutyRatePercent).toBe(6);
    expect(male.stampDutyAmountINR).toBe(108000);

    // Sub-5-Lakh registration threshold test
    const smallPlot = calculateAssamTransferDuties(400000, 1.0, 350000, 'female', 5000);
    expect(smallPlot.registrationFeeRatePercent).toBe(2);
  });

  it('detects Chapter X Tribal Belt / 6th Schedule restrictions and blocks Annual (Eksona) Patta sale', () => {
    const baksaCheck = evaluateAssamStatutoryEligibility('Baksa', 'Barama', 'Periodic Patta (Khiraj Myadi)');
    expect(baksaCheck.isChapterXBeltOrCouncil).toBe(true);
    expect(baksaCheck.transferabilityStatus).toBe('RESTRICTED_CHAPTER_X');
    expect(baksaCheck.sixthScheduleCouncil).toContain('BTR');

    const eksonaCheck = evaluateAssamStatutoryEligibility('Kamrup', 'Changsari', 'Annual Patta (Eksona)');
    expect(eksonaCheck.isAnnualEksonaPatta).toBe(true);
    expect(eksonaCheck.transferabilityStatus).toBe('BLOCKED_ANNUAL_PATTA');

    const cleanCheck = evaluateAssamStatutoryEligibility('Jorhat', 'Cinnamara', 'Periodic Patta (Khiraj Myadi)');
    expect(cleanCheck.transferabilityStatus).toBe('TRANSFERRABLE_WITH_NOC');
  });

  it('validates 14-digit Assam ULPIN (Bhu-Aadhaar) with LGD state code 18', () => {
    const valid = validateAssamUlpin('18290412008901');
    expect(valid.valid).toBe(true);
    expect(valid.stateCode).toBe('18');

    const nonAssam = validateAssamUlpin('27290412008901');
    expect(nonAssam.valid).toBe(false);
  });

  it('evaluates Spatial Hedonic Valuation corridor and ASDMA Flood Hazard layer', async () => {
    const hpm = calculateSpatialHedonicValuation({
      areaBigha: 2.5,
      circleRatePerBighaINR: 680000,
      askingPriceINR: 1800000,
      landType: 'Agricultural Land',
      highwayDistanceKm: 0.4,
      floodHazardTier: 'Low-Moderate',
      isChapterXOrAnnual: false,
    });
    expect(hpm.estimatedFairValueINR).toBeGreaterThan(hpm.circleValueTotalINR);
    expect(hpm.drivers).toHaveLength(4);

    const floodMajuli = calculateFloodHazardProfile(26.95, 94.17, 45, 'Majuli');
    expect(floodMajuli.hazardTier).toBe('Very High');

    const bundle = await getAuthoritativeGeoIntelligence('AS-KMP-001', 26.2442, 91.7061, 'Kamrup', 'Changsari');
    expect(bundle.floodHazard).toBeDefined();
    expect(bundle.floodHazard.source).toContain('NRSC / ASDMA');
  });
});
