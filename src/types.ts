export type ApplicantType = 'Individual' | 'Joint' | 'Company' | 'Trust';
export type PropertyPurpose = 'Owner Occupied' | 'Investment' | 'Commercial';
export type ApplicationStatus = 'Proceed' | 'Escalate' | 'Decline' | 'Pending';
export type TrafficLight = 'Green' | 'Amber' | 'Red';

export interface Application {
  id: string;
  applicantName: string;
  entityName?: string;
  applicantType: ApplicantType;
  income: number;
  loanAmount: number;
  propertyValue: number;
  liabilities: number;
  postcode: string;
  propertyPurpose: PropertyPurpose;
  consent: boolean;
  status: ApplicationStatus;
  trafficLight: TrafficLight;
  lvr: number;
  dateSubmitted: string;
  servicingProxy?: number;
  netLendPosition?: number;
  reasonCodes: string[];
  riskSignals: string[];
  summaryNarrative: string;
}

export interface Lender {
  id: string;
  name: string;
  logo: string;
  maxLVR: number;
  postcodeAppetite: string[]; // ['Metro', 'Regional']
  policyFit: number; // 0-100
  riskAppetite: 'High' | 'Medium' | 'Low';
  suitabilityScore: number;
  recommendationReason: string;
}

export interface PolicyRule {
  id: string;
  category: 'Postcode' | 'LVR' | 'Servicing' | 'Credit' | 'General';
  title: string;
  description: string;
  threshold?: string;
  status: 'Active' | 'Draft';
  version: string;
  lastUpdated: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  applicationId: string;
  action: string;
  layer: 'Capture' | 'Decision' | 'Execution' | 'System';
  actor: string;
  policyVersion: string;
  details: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Broker' | 'Lender';
}
