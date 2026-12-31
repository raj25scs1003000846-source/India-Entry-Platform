export type CurrencyCode =
  | 'USD'
  | 'INR'
  | 'JPY'
  | 'EUR'
  | 'GBP'
  | 'SGD'
  | 'KRW'
  | 'AED'
  | 'MUR';

export type CompanyType =
  | 'Startup'
  | 'SME'
  | 'Mid-sized enterprise'
  | 'Large enterprise';

export type BusinessObjectiveId =
  | 'export-to-india'
  | 'import-from-india'
  | 'manufacture-in-india'
  | 'invest-in-india'
  | 'establish-subsidiary'
  | 'rd-centre'
  | 'hybrid-strategy'
  | 'joint-venture'
  | 'contract-manufacturing'
  | 'assembly-operations'
  | 'distribution-dealership'
  | 'ecommerce-direct'
  | 'service-business';

export type SalesChannel = 'B2B' | 'B2C' | 'B2G';

export interface ProductEntry {
  id: string;
  name: string;
  description: string;
  category: string;
  subcategory: string;
  specs: string;
  hsCode: string;
  unitValueUsd: number;
  unitOfMeasure: string;
  annualDemandUnits: number;
  expectedProductionVolumeUnits: number;
  targetCustomers: string;
  channels: SalesChannel[];
  salesMarket: 'Domestic' | 'International' | 'Both';
  rawMaterialNotes: string;
  importedComponentNotes: string;
  technologyNotes: string;
  certificationsNotes: string;
}

export interface ExtendedCompanyProfile {
  legalCompanyName: string;
  parentCompanyName: string;
  yearOfIncorporation: string;
  employeeCountRange: string;
  registrationDetails: string;
  ownershipStructure: string;
  uboSummary: string;
  shareholdingNotes: string;
  existingSubsidiaries: string;
  financialCapacityRange: string;
}

export interface ExtendedFinancials {
  isConfidential: boolean;
  budgetMode: 'range' | 'exact';
  budgetRangeLabel: string;
  marketingBudgetUsd: number;
  logisticsBudgetUsd: number;
  warehouseBudgetUsd: number;
  labourCostPerUnitUsd: number;
  rawMaterialCostPerUnitUsd: number;
  targetProfitMarginPct: number;
  targetRoiPct: number;
  desiredBreakEvenMonths: number;
  desiredPaybackYears: number;
  loanRequirementUsd: number;
}

export interface OperationsRequirements {
  needsManufacturingFacility: boolean;
  landAreaSqm: number;
  powerRequirementKw: number;
  waterRequirementKld: number;
  skilledWorkersCount: number;
  unskilledWorkersCount: number;
  rawMaterialSourcing: 'Domestic' | 'Imported' | 'Mixed';
  warehouseAreaSqm: number;
  qualityControlNotes: string;
  environmentalComplianceNotes: string;
  industrialInfraNotes: string;
}

export interface LocationPreferences {
  preferredStates: string[];
  preferredCities: string;
  preferredIndustrialZone: string;
  portProximityRequired: boolean;
  airportProximityRequired: boolean;
  supplierProximityRequired: boolean;
  customerProximityRequired: boolean;
  labourPriority: 'Cost' | 'Skill' | 'Balanced';
  incentivePriority: 'High' | 'Moderate' | 'Low';
  noPreferenceRecommendBest: boolean;
  selectedOverrideStateId: string | null;
}

export interface ImportExportDetails {
  importSourcingCountry: string;
  importSupplierNotes: string;
  importFreightMode: 'Sea' | 'Air' | 'Multimodal';
  importCustomsNotes: string;
  importTradeAgreementNotes: string;
  importDistributionPlan: string;
  exportTargetCountries: string;
  exportPortPreference: string;
  exportIncentiveInterest: string;
  exportLogisticsNotes: string;
  expectedExportRevenueUsd: number;
}

export interface LegalComplianceProfile {
  entityPreference: string;
  lbcStatus: 'none' | 'minority' | 'over10' | 'unsure';
  fdiNotes: string;
  femaNotes: string;
  gstRequired: boolean;
  iecRequired: boolean;
  bisRequired: boolean;
  envClearanceNeeded: boolean;
  labourComplianceNeeded: boolean;
  ipProtectionNotes: string;
  sectorLicencesNotes: string;
  statePermissionsNotes: string;
}

export interface AssessmentVersionEntry {
  version: number;
  savedAt: string;
  label: string;
  originCountry: string;
  industryName: string;
  modelsCount: number;
  recommendedStrategy: 'import' | 'manufacture' | 'hybrid';
  selectedStateId: string | null;
}

/**
 * Intentionally optional / deferred until post-assessment Sign Up & Get Started.
 * Initial 3-step assessment NEVER requires private company details.
 */
export interface CompanyProfileInput {
  originCountry: string;
  companyName: string;
  companyWebsite: string;
  companyType: CompanyType;
  yearsOfOperation: string;
  annualRevenueRange: string;
  operatingCountries: string;
  existingIndiaPresence: string;
  availableCapitalUsd: number;
  capitalRangeLabel: string;
  reportingCurrency: CurrencyCode;
}

export interface ConditionalObjectiveAnswers {
  exportCurrentSellingPriceUsd: number;
  exportAnnualQuantity: number;
  exportTargetIndiaPriceUsd: number;
  exportHasDistributor: 'yes' | 'searching' | 'no';
  mfgCapacityUnitsPerYear: number;
  mfgComplexity: 'Low' | 'Moderate' | 'High';
  mfgMachinerySource: 'Imported' | 'Mixed' | 'Local';
  mfgRawMaterialSource: 'Imported' | 'Mixed' | 'Local';
  mfgTargetIndiaVolume: number;
  mfgExpectedExportVolume: number;
  mfgPreferredLocation: string;
  importProductsToSource: string;
  importDestinationCountries: string;
  importAnnualVolumeUsd: number;
  importQualityCertifications: string;
  importSupplierPreference: string;
  investMode: 'Greenfield' | 'Acquisition' | 'Joint Venture';
  investAmountUsd: number;
  investOwnershipPreference: '100% WOS' | 'Majority (51%+)' | 'Minority / JV';
  investTimeline: string;
  hybridInitialImportVolume: number;
  hybridLocalAssemblySharePct: number;
  hybridLocalComponentSharePct: number;
  hybridTransitionMonths: number;
}

export interface IndustryProductInput {
  industryId: string;
  customIndustryName: string;
  productName: string;
  productCategory: string;
  productSpecs: string;
  hsCode: string;
  hsCodeUnknown: boolean;
  sellingPriceUsd: number;
  expectedAnnualSalesUnits: number;
  customerSegment: 'B2B' | 'B2C' | 'Both';
  incomeSegment: 'Value' | 'Mid-Market' | 'Premium / Enterprise';
  existingCompetitors: string;
  manufacturedInIndiaAlready: 'yes' | 'partially' | 'no' | 'unsure';
}

export interface MarketAssumptionsInput {
  tamUsdMillions: number;
  samSharePct: number;
  somSharePct: number;
  annualGrowthPct: number;
  avgOrderValueUsd: number;
  importDemandSharePct: number;
  domesticCapacitySharePct: number;
  marketPenetrationPct: number;
}

export interface StrategyCostOverrides {
  unitManufacturingCostOverseasUsd: number;
  freightAndInsurancePct: number;
  customsDutyPct: number;
  swsPct: number; // Social Welfare Surcharge (typically % of BCD — provisional!)
  igstPct: number;
  portClearancePerUnitUsd: number;
  domesticLogisticsPerUnitUsd: number;
  distributorMarginPct: number;
  indiaLandAndInfraUsd: number;
  indiaMachineryUsd: number;
  indiaUnitVariableCostUsd: number;
  indiaAnnualFixedOpexUsd: number;
  hybridInitialCapexSharePct: number;
  hybridUnitVariableCostUsd: number;
  hybridAnnualFixedOpexUsd: number;
  corporateTaxPct: number;
  incentiveOffsetPct: number;
}

export interface FinancingInput {
  equitySharePct: number;
  interestRatePct: number;
  repaymentYears: number;
  workingCapitalMonths: number;
  existingCashReserveUsd: number;
  investmentTimeline: string;
}

export type CountryPriorityPreset =
  | 'balanced'
  | 'lowest-cost'
  | 'domestic-market'
  | 'logistics'
  | 'supplier-ecosystem'
  | 'lowest-capex'
  | 'long-term-growth';

export interface CountryWeights {
  labourCost: number;
  skilledWorkforce: number;
  landCost: number;
  electricityCost: number;
  machineryAvailability: number;
  rawMaterialAvailability: number;
  supplierEcosystem: number;
  infrastructure: number;
  internationalLogistics: number;
  importExportDuties: number;
  corporateTaxation: number;
  govIncentives: number;
  financingAvailability: number;
  regulatoryEase: number;
  domesticMarketPotential: number;
}

export type CaCsAssistanceChoice =
  | 'ca-match'
  | 'cs-match'
  | 'fema-rbi'
  | 'incorporation'
  | 'customs-tax'
  | 'manufacturing-setup'
  | 'independent';

export interface AssessmentInput {
  assessmentId: string;
  updatedAt: string;
  company: CompanyProfileInput;
  objectives: BusinessObjectiveId[];
  objectiveDetails: ConditionalObjectiveAnswers;
  product: IndustryProductInput;
  market: MarketAssumptionsInput;
  costs: StrategyCostOverrides;
  financing: FinancingInput;
  countryPriorityPreset: CountryPriorityPreset;
  countryWeights: CountryWeights;
  selectedCompareCountries: string[];
  needsCaCsAssistance: 'yes' | 'exploring' | 'no';
  assistanceTopic: CaCsAssistanceChoice;
  // --- Centralized Intelligence Profile Extensions ---
  selectedBusinessModels: string[];
  products: ProductEntry[];
  extendedCompany: ExtendedCompanyProfile;
  extendedFinancials: ExtendedFinancials;
  operations: OperationsRequirements;
  locationPreferences: LocationPreferences;
  importExport: ImportExportDetails;
  legalCompliance: LegalComplianceProfile;
  completedSections: string[];
  versions: AssessmentVersionEntry[];
}

export interface MockAuthUser {
  investorId: string;
  fullName: string;
  email: string;
  organization: string;
  website?: string;
  phone?: string;
  accountType: 'investor' | 'professional';
  signedInAt: string;
}

export interface SavedAssessmentRecord {
  assessmentId: string;
  investorId: string;
  savedAt: string;
  input: AssessmentInput;
  recommendedStrategy: 'import' | 'manufacture' | 'hybrid';
  recommendedHubs: string[];
  lastCompletedStep: number;
}
