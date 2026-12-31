import type {
  AssessmentInput,
  MockAuthUser,
  ProductEntry,
  SavedAssessmentRecord,
} from '../types/assessment';
import {
  DEFAULT_COUNTRY_WEIGHTS,
  INDUSTRY_PROFILES,
} from '../data/intelligenceData';

/**
 * Storage keys — Central Business Profile persists across browser sessions
 * via localStorage (Supabase-ready adapter pattern: replace read/write functions
 * with Supabase Postgres tables `business_profiles`, `assessments`, and
 * `assessment_versions` protected by Row-Level Security in production).
 */
const CENTRAL_PROFILE_KEY = 'iep_central_business_profile_v1';
const DRAFT_KEY = 'iep_assessment_draft_v2';
const SAVED_RECORDS_KEY = 'iep_saved_assessments_preview_v1';
const AUTH_USER_KEY = 'iep_auth_user_preview_v1';

export function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createProductEntryFromIndustry(industryId: string): ProductEntry {
  const ind =
    INDUSTRY_PROFILES.find((p) => p.id === industryId) || INDUSTRY_PROFILES[0];
  return {
    id: makeId('prod'),
    name: ind.defaultProductName,
    description: '',
    category: ind.name,
    subcategory: ind.productSuggestions[0] || ind.name,
    specs: '',
    hsCode: '',
    unitValueUsd: ind.defaultUnitPriceUsd,
    unitOfMeasure: 'Units',
    annualDemandUnits: 6500,
    expectedProductionVolumeUnits: 6500,
    targetCustomers: 'Mid-market & Enterprise',
    channels: ['B2B'],
    salesMarket: 'Domestic',
    rawMaterialNotes: '',
    importedComponentNotes: '',
    technologyNotes: '',
    certificationsNotes: ind.certificationsRequired.join('; '),
  };
}

export function createDefaultAssessmentInput(industryId = 'headphones-audio'): AssessmentInput {
  const ind =
    INDUSTRY_PROFILES.find((p) => p.id === industryId) || INDUSTRY_PROFILES[0];
  const indiaVar = Math.round(ind.defaultUnitPriceUsd * ind.defaultIndiaVariableRatio);
  const hybridVar = Math.round(
    (ind.defaultOverseasUnitCostUsd * (1 + ind.defaultDutyPct / 200) + indiaVar) / 2
  );

  return {
    assessmentId: makeId('asm'),
    updatedAt: new Date().toISOString(),
    company: {
      originCountry: 'Japan',
      companyName: '',
      companyWebsite: '',
      companyType: 'SME',
      yearsOfOperation: '5–10 years',
      annualRevenueRange: 'Not disclosed yet',
      operatingCountries: '',
      existingIndiaPresence: 'None yet',
      availableCapitalUsd: 0,
      capitalRangeLabel: 'Optional — Not disclosed yet',
      reportingCurrency: 'USD',
    },
    objectives: ['export-to-india'],
    objectiveDetails: {
      exportCurrentSellingPriceUsd: ind.defaultUnitPriceUsd,
      exportAnnualQuantity: 6000,
      exportTargetIndiaPriceUsd: ind.defaultUnitPriceUsd,
      exportHasDistributor: 'searching',
      mfgCapacityUnitsPerYear: 15000,
      mfgComplexity: 'Moderate',
      mfgMachinerySource: 'Mixed',
      mfgRawMaterialSource: 'Mixed',
      mfgTargetIndiaVolume: 8000,
      mfgExpectedExportVolume: 2000,
      mfgPreferredLocation: 'Undecided — Recommend Best Fit',
      importProductsToSource: '',
      importDestinationCountries: 'Japan, United States',
      importAnnualVolumeUsd: 500000,
      importQualityCertifications: 'ISO 9001',
      importSupplierPreference: 'Tier-1 / Export Ready',
      investMode: 'Greenfield',
      investAmountUsd: 1_500_000,
      investOwnershipPreference: '100% WOS',
      investTimeline: '6–12 months',
      hybridInitialImportVolume: 4000,
      hybridLocalAssemblySharePct: 50,
      hybridLocalComponentSharePct: 35,
      hybridTransitionMonths: 18,
    },
    product: {
      industryId: ind.id,
      customIndustryName: '',
      productName: ind.defaultProductName,
      productCategory: ind.name,
      productSpecs: '',
      hsCode: '',
      hsCodeUnknown: true,
      sellingPriceUsd: ind.defaultUnitPriceUsd,
      expectedAnnualSalesUnits: 6500,
      customerSegment: 'B2B',
      incomeSegment: 'Mid-Market',
      existingCompetitors: 'Global Tier-1 & domestic suppliers',
      manufacturedInIndiaAlready: 'partially',
    },
    market: {
      tamUsdMillions: ind.defaultTamUsdMillions,
      samSharePct: ind.defaultSamSharePct,
      somSharePct: ind.defaultSomSharePct,
      annualGrowthPct: ind.defaultGrowthPct,
      avgOrderValueUsd: ind.defaultUnitPriceUsd,
      importDemandSharePct: 38,
      domesticCapacitySharePct: 62,
      marketPenetrationPct: 18,
    },
    costs: {
      unitManufacturingCostOverseasUsd: ind.defaultOverseasUnitCostUsd,
      freightAndInsurancePct: 7,
      customsDutyPct: ind.defaultDutyPct,
      swsPct: ind.defaultSwsPct ?? 10,
      igstPct: ind.defaultIgstPct,
      portClearancePerUnitUsd: Math.max(4, Math.round(ind.defaultOverseasUnitCostUsd * 0.04)),
      domesticLogisticsPerUnitUsd: Math.max(5, Math.round(ind.defaultOverseasUnitCostUsd * 0.05)),
      distributorMarginPct: 8,
      indiaLandAndInfraUsd: ind.defaultIndiaLandInfraUsd,
      indiaMachineryUsd: ind.defaultIndiaMachineryUsd,
      indiaUnitVariableCostUsd: indiaVar,
      indiaAnnualFixedOpexUsd: ind.defaultIndiaFixedOpexUsd,
      hybridInitialCapexSharePct: 38,
      hybridUnitVariableCostUsd: hybridVar,
      hybridAnnualFixedOpexUsd: Math.round(ind.defaultIndiaFixedOpexUsd * 0.58),
      corporateTaxPct: 25.17,
      incentiveOffsetPct: 0,
    },
    financing: {
      equitySharePct: 65,
      interestRatePct: 9.5,
      repaymentYears: 5,
      workingCapitalMonths: 3,
      existingCashReserveUsd: 400_000,
      investmentTimeline: '6–12 months',
    },
    countryPriorityPreset: 'balanced',
    countryWeights: { ...DEFAULT_COUNTRY_WEIGHTS },
    selectedCompareCountries: ['india', 'vietnam', 'thailand', 'malaysia', 'indonesia', 'china', 'mexico'],
    needsCaCsAssistance: 'exploring',
    assistanceTopic: 'ca-match',
    selectedBusinessModels: ['Flagship B2B Unit'],
    products: [createProductEntryFromIndustry(ind.id)],
    extendedCompany: {
      legalCompanyName: '',
      parentCompanyName: '',
      yearOfIncorporation: '',
      employeeCountRange: '50–250',
      registrationDetails: '',
      ownershipStructure: 'Private / Founder-Owned',
      uboSummary: '',
      shareholdingNotes: '',
      existingSubsidiaries: '',
      financialCapacityRange: '$500K – $2M',
    },
    extendedFinancials: {
      isConfidential: false,
      budgetMode: 'range',
      budgetRangeLabel: 'Not disclosed yet',
      marketingBudgetUsd: 50000,
      logisticsBudgetUsd: 40000,
      warehouseBudgetUsd: 30000,
      labourCostPerUnitUsd: Math.max(2, Math.round(indiaVar * 0.16)),
      rawMaterialCostPerUnitUsd: Math.max(5, Math.round(indiaVar * 0.52)),
      targetProfitMarginPct: 22,
      targetRoiPct: 18,
      desiredBreakEvenMonths: 24,
      desiredPaybackYears: 3.5,
      loanRequirementUsd: 0,
    },
    operations: {
      needsManufacturingFacility: false,
      landAreaSqm: 2000,
      powerRequirementKw: 150,
      waterRequirementKld: 20,
      skilledWorkersCount: 25,
      unskilledWorkersCount: 40,
      rawMaterialSourcing: 'Mixed',
      warehouseAreaSqm: 800,
      qualityControlNotes: 'ISO 9001 / category-specific inspection',
      environmentalComplianceNotes: 'Verify SPCB Consent to Establish (CTE) category',
      industrialInfraNotes: 'Plug-and-play industrial park with reliable 3-phase power',
    },
    locationPreferences: {
      preferredStates: [],
      preferredCities: '',
      preferredIndustrialZone: '',
      portProximityRequired: true,
      airportProximityRequired: true,
      supplierProximityRequired: false,
      customerProximityRequired: true,
      labourPriority: 'Balanced',
      incentivePriority: 'Moderate',
      noPreferenceRecommendBest: true,
      selectedOverrideStateId: null,
    },
    importExport: {
      importSourcingCountry: 'Japan',
      importSupplierNotes: '',
      importFreightMode: 'Sea',
      importCustomsNotes: '',
      importTradeAgreementNotes: '',
      importDistributionPlan: 'Authorized Indian B2B distributor / importer of record',
      exportTargetCountries: 'United States, Japan, EU',
      exportPortPreference: 'Nearest deep-water container port',
      exportIncentiveInterest: 'RoDTEP / EPCG (verify applicability)',
      exportLogisticsNotes: '',
      expectedExportRevenueUsd: 0,
    },
    legalCompliance: {
      entityPreference: 'Wholly Owned Subsidiary (Private Limited)',
      lbcStatus: 'none',
      fdiNotes: '',
      femaNotes: '',
      gstRequired: true,
      iecRequired: true,
      bisRequired: false,
      envClearanceNeeded: false,
      labourComplianceNeeded: true,
      ipProtectionNotes: 'Trademark & design filing prior to India market launch',
      sectorLicencesNotes: '',
      statePermissionsNotes: '',
    },
    completedSections: [],
    versions: [],
  };
}

export function applyIndustryDefaults(
  prev: AssessmentInput,
  industryId: string
): AssessmentInput {
  const ind = INDUSTRY_PROFILES.find((p) => p.id === industryId);
  if (!ind) return prev;
  const indiaVar = Math.round(ind.defaultUnitPriceUsd * ind.defaultIndiaVariableRatio);
  const hybridVar = Math.round(
    (ind.defaultOverseasUnitCostUsd * (1 + ind.defaultDutyPct / 200) + indiaVar) / 2
  );

  // Choose contextually relevant comparison countries per industry
  const isTechOrService = industryId === 'it-software' || industryId === 'ai-saas';
  const recommendedCompareCountries = isTechOrService
    ? ['india', 'singapore', 'uae', 'vietnam', 'malaysia', 'china']
    : ['india', 'china', 'vietnam', 'thailand', 'malaysia', 'indonesia', 'mexico'];

  return {
    ...prev,
    updatedAt: new Date().toISOString(),
    product: {
      ...prev.product,
      industryId: ind.id,
      productName: ind.defaultProductName,
      productCategory: ind.name,
      sellingPriceUsd: ind.defaultUnitPriceUsd,
    },
    products:
      prev.products.length <= 1
        ? [createProductEntryFromIndustry(ind.id)]
        : prev.products,
    market: {
      ...prev.market,
      tamUsdMillions: ind.defaultTamUsdMillions,
      samSharePct: ind.defaultSamSharePct,
      somSharePct: ind.defaultSomSharePct,
      annualGrowthPct: ind.defaultGrowthPct,
      avgOrderValueUsd: ind.defaultUnitPriceUsd,
    },
    costs: {
      ...prev.costs,
      unitManufacturingCostOverseasUsd: ind.defaultOverseasUnitCostUsd,
      customsDutyPct: ind.defaultDutyPct,
      swsPct: ind.defaultSwsPct ?? 10,
      igstPct: ind.defaultIgstPct,
      portClearancePerUnitUsd: Math.max(4, Math.round(ind.defaultOverseasUnitCostUsd * 0.04)),
      domesticLogisticsPerUnitUsd: Math.max(5, Math.round(ind.defaultOverseasUnitCostUsd * 0.05)),
      indiaLandAndInfraUsd: ind.defaultIndiaLandInfraUsd,
      indiaMachineryUsd: ind.defaultIndiaMachineryUsd,
      indiaUnitVariableCostUsd: indiaVar,
      indiaAnnualFixedOpexUsd: ind.defaultIndiaFixedOpexUsd,
      hybridUnitVariableCostUsd: hybridVar,
      hybridAnnualFixedOpexUsd: Math.round(ind.defaultIndiaFixedOpexUsd * 0.58),
    },
    selectedCompareCountries: recommendedCompareCountries,
  };
}

export function mergeWithDefaults(partial: Partial<AssessmentInput> | null): AssessmentInput {
  const base = createDefaultAssessmentInput(partial?.product?.industryId || 'headphones-audio');
  if (!partial) return base;
  return {
    ...base,
    ...partial,
    company: { ...base.company, ...(partial.company || {}) },
    objectiveDetails: { ...base.objectiveDetails, ...(partial.objectiveDetails || {}) },
    product: { ...base.product, ...(partial.product || {}) },
    market: { ...base.market, ...(partial.market || {}) },
    costs: { ...base.costs, ...(partial.costs || {}) },
    financing: { ...base.financing, ...(partial.financing || {}) },
    countryWeights: { ...base.countryWeights, ...(partial.countryWeights || {}) },
    extendedCompany: { ...base.extendedCompany, ...(partial.extendedCompany || {}) },
    extendedFinancials: { ...base.extendedFinancials, ...(partial.extendedFinancials || {}) },
    operations: { ...base.operations, ...(partial.operations || {}) },
    locationPreferences: { ...base.locationPreferences, ...(partial.locationPreferences || {}) },
    importExport: { ...base.importExport, ...(partial.importExport || {}) },
    legalCompliance: { ...base.legalCompliance, ...(partial.legalCompliance || {}) },
    objectives:
      Array.isArray(partial.objectives) && partial.objectives.length > 0
        ? partial.objectives
        : base.objectives,
    selectedBusinessModels:
      Array.isArray(partial.selectedBusinessModels) && partial.selectedBusinessModels.length > 0
        ? partial.selectedBusinessModels
        : base.selectedBusinessModels,
    products:
      Array.isArray(partial.products) && partial.products.length > 0
        ? partial.products
        : base.products,
    completedSections: Array.isArray(partial.completedSections) ? partial.completedSections : [],
    versions: Array.isArray(partial.versions) ? partial.versions : [],
  };
}

export function loadCentralBusinessProfile(): AssessmentInput | null {
  try {
    const raw = localStorage.getItem(CENTRAL_PROFILE_KEY);
    if (raw) return mergeWithDefaults(JSON.parse(raw) as Partial<AssessmentInput>);
    // Fallback migrate any session draft cleanly so zero data is lost
    const draftRaw = sessionStorage.getItem(DRAFT_KEY);
    if (draftRaw) return mergeWithDefaults(JSON.parse(draftRaw) as Partial<AssessmentInput>);
    return null;
  } catch {
    return null;
  }
}

export function saveCentralBusinessProfile(input: AssessmentInput): void {
  const payload = { ...input, updatedAt: new Date().toISOString() };
  try {
    localStorage.setItem(CENTRAL_PROFILE_KEY, JSON.stringify(payload));
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota / restriction errors
  }
}

export function loadDraftAssessment(): AssessmentInput | null {
  return loadCentralBusinessProfile();
}

export function saveDraftAssessment(input: AssessmentInput): void {
  saveCentralBusinessProfile(input);
}

export function clearDraftAssessment(): void {
  try {
    localStorage.removeItem(CENTRAL_PROFILE_KEY);
    sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    // Ignore
  }
}

export function getPreviewAuthUser(): MockAuthUser | null {
  try {
    const raw = localStorage.getItem(AUTH_USER_KEY) || sessionStorage.getItem(AUTH_USER_KEY);
    return raw ? (JSON.parse(raw) as MockAuthUser) : null;
  } catch {
    return null;
  }
}

export function setPreviewAuthUser(user: MockAuthUser | null): void {
  try {
    if (!user) {
      localStorage.removeItem(AUTH_USER_KEY);
      sessionStorage.removeItem(AUTH_USER_KEY);
    } else {
      const s = JSON.stringify(user);
      localStorage.setItem(AUTH_USER_KEY, s);
      sessionStorage.setItem(AUTH_USER_KEY, s);
    }
  } catch {
    // Ignore
  }
}

export function saveAuthenticatedAssessmentPreview(
  record: SavedAssessmentRecord
): void {
  try {
    saveCentralBusinessProfile(record.input);
    const existing = listSavedAssessmentsPreview();
    const filtered = existing.filter((r) => r.assessmentId !== record.assessmentId);
    const next = [record, ...filtered].slice(0, 10);
    localStorage.setItem(SAVED_RECORDS_KEY, JSON.stringify(next));
    sessionStorage.setItem(SAVED_RECORDS_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
}

export function listSavedAssessmentsPreview(): SavedAssessmentRecord[] {
  try {
    const raw =
      localStorage.getItem(SAVED_RECORDS_KEY) || sessionStorage.getItem(SAVED_RECORDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedAssessmentRecord[];
    return parsed.map((r) => ({ ...r, input: mergeWithDefaults(r.input) }));
  } catch {
    return [];
  }
}
