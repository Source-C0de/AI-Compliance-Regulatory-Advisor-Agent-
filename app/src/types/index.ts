// Types for AI Compliance Advisor Agent

export type ProductCategory = 
  | 'cosmetics' 
  | 'food' 
  | 'pharmaceuticals' 
  | 'perfumes' 
  | 'water' 
  | 'supplements'
  | 'medical-devices';

export interface ProductFormData {
  productType: ProductCategory;
  productName: string;
  ingredients: string;
  targetMarket: string;
  isImported: boolean;
  hasAnimalIngredients: boolean;
  isForChildren: boolean;
  isForSensitiveArea: boolean;
  containsPreservatives: boolean;
  hasFragrance: boolean;
}

export interface TestRequirement {
  id: string;
  name: string;
  description: string;
  category: 'microbiological' | 'chemical' | 'physical' | 'stability' | 'safety' | 'regulatory';
  estimatedCost: number;
  estimatedDays: number;
  priority: 'mandatory' | 'recommended' | 'optional';
  regulatoryBasis: string[];
  applicableStandards: string[];
  whyRequired: string;
}

export interface ComplianceResult {
  productType: ProductCategory;
  requiredTests: TestRequirement[];
  totalEstimatedCost: number;
  totalEstimatedDays: number;
  certificates: CertificateRequirement[];
  regulatoryFrameworks: string[];
  riskLevel: 'low' | 'medium' | 'high';
  actionItems: string[];
  notes: string[];
}

export interface CertificateRequirement {
  name: string;
  description: string;
  issuingBody: string;
  validityPeriod: string;
  isMandatory: boolean;
}

export interface RegulatoryFramework {
  id: string;
  name: string;
  fullName: string;
  description: string;
  applicableProducts: ProductCategory[];
  keyRequirements: string[];
}

export interface TestCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface PricingTier {
  testCategory: string;
  basePrice: number;
  priceRange: [number, number];
  factors: string[];
}

export interface AnalysisProgress {
  status: 'started' | 'analyzing' | 'completed' | 'error';
  currentStep: string;
  progress: number;
  message: string;
  result?: ComplianceResult;
}
