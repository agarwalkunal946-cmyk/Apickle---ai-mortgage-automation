import { Application, Lender, PolicyRule, AuditLog } from '../types';

export const DUMMY_APPLICANTS: Application[] = [
  {
    id: 'APP-001',
    applicantName: 'James Wilson',
    applicantType: 'Individual',
    income: 145000,
    loanAmount: 480000,
    propertyValue: 650000,
    liabilities: 12000,
    postcode: '2000',
    propertyPurpose: 'Owner Occupied',
    consent: true,
    status: 'Proceed',
    trafficLight: 'Green',
    lvr: 73.8,
    dateSubmitted: '2024-05-10T09:30:00Z',
    servicingProxy: 1.85,
    netLendPosition: 145000,
    reasonCodes: ['LVR_OK', 'INC_STABLE'],
    riskSignals: [],
    summaryNarrative: 'Strong applicant with stable income and conservative LVR. Proceed with standard workflow.'
  },
  {
    id: 'APP-002',
    applicantName: 'Sarah & Mark Chen',
    applicantType: 'Joint',
    income: 210000,
    loanAmount: 850000,
    propertyValue: 1100000,
    liabilities: 45000,
    postcode: '3000',
    propertyPurpose: 'Investment',
    consent: true,
    status: 'Escalate',
    trafficLight: 'Amber',
    lvr: 77.2,
    dateSubmitted: '2024-05-11T14:20:00Z',
    servicingProxy: 1.45,
    netLendPosition: 205000,
    reasonCodes: ['LVR_HIGH_INV', 'EXP_HIGH'],
    riskSignals: ['High liability overhead'],
    summaryNarrative: 'Joint application shows adequate income but high relative liabilities for investment purpose.'
  },
  {
    id: 'APP-003',
    applicantName: 'Tech Solutions Pty Ltd',
    entityName: 'Tech Solutions Prop Trust',
    applicantType: 'Company',
    income: 450000,
    loanAmount: 1200000,
    propertyValue: 1400000,
    liabilities: 150000,
    postcode: '2150',
    propertyPurpose: 'Commercial',
    consent: true,
    status: 'Decline',
    trafficLight: 'Red',
    lvr: 85.7,
    dateSubmitted: '2024-05-12T11:00:00Z',
    servicingProxy: 0.95,
    netLendPosition: -25000,
    reasonCodes: ['LVR_EXCEED', 'SERV_FAIL'],
    riskSignals: ['Commercial postcode restriction', 'Insufficient servicing proxy'],
    summaryNarrative: 'Application declined due to LVR exceeding commercial thresholds and negative servicing buffer.'
  }
];

// Add 9 more to make 12
for (let i = 4; i <= 12; i++) {
  const isProceed = i % 3 === 0;
  const isEscalate = i % 3 === 1;
  DUMMY_APPLICANTS.push({
    id: `APP-00${i}`,
    applicantName: `Demo Applicant ${i}`,
    applicantType: i % 2 === 0 ? 'Individual' : 'Joint',
    income: 80000 + (Math.random() * 200000),
    loanAmount: 300000 + (Math.random() * 500000),
    propertyValue: 500000 + (Math.random() * 800000),
    liabilities: Math.random() * 50000,
    postcode: (2000 + Math.floor(Math.random() * 1000)).toString(),
    propertyPurpose: i % 2 === 0 ? 'Owner Occupied' : 'Investment',
    consent: true,
    status: isProceed ? 'Proceed' : (isEscalate ? 'Escalate' : 'Decline'),
    trafficLight: isProceed ? 'Green' : (isEscalate ? 'Amber' : 'Red'),
    lvr: 60 + (Math.random() * 30),
    dateSubmitted: new Date(Date.now() - Math.random() * 1000000000).toISOString(),
    reasonCodes: ['AUTO_GEN'],
    riskSignals: [],
    summaryNarrative: 'Synthetic demo data generated for MVP visualization.'
  });
}

export const DUMMY_LENDERS: Lender[] = [
  {
    id: 'L-001',
    name: 'Prime Alpha Bank',
    logo: '🏦',
    maxLVR: 80,
    postcodeAppetite: ['Metro', 'Regional'],
    policyFit: 95,
    riskAppetite: 'Low',
    suitabilityScore: 98,
    recommendationReason: 'Excellent match for owner-occupied metro properties with LVR < 75%.'
  },
  {
    id: 'L-002',
    name: 'SwiftLend Digital',
    logo: '⚡',
    maxLVR: 95,
    postcodeAppetite: ['Metro'],
    policyFit: 85,
    riskAppetite: 'Medium',
    suitabilityScore: 92,
    recommendationReason: 'Fast processed, high-LVR friendly for first-time buyers.'
  },
  {
    id: 'L-003',
    name: 'Horizon Capital',
    logo: '🌅',
    maxLVR: 70,
    postcodeAppetite: ['Metro', 'Regional', 'Commercial'],
    policyFit: 70,
    riskAppetite: 'High',
    suitabilityScore: 75,
    recommendationReason: 'Specialist in complex entities and commercial property types.'
  }
];

for(let i=4; i<=8; i++) {
    DUMMY_LENDERS.push({
        id: `L-00${i}`,
        name: `Lender Partner ${i}`,
        logo: '💎',
        maxLVR: 80 + Math.floor(Math.random() * 10),
        postcodeAppetite: ['Metro'],
        policyFit: 60 + Math.floor(Math.random() * 40),
        riskAppetite: 'Medium',
        suitabilityScore: 70 + Math.floor(Math.random() * 30),
        recommendationReason: 'Robust middle-market options with flexible servicing rules.'
    });
}

export const DUMMY_POLICIES: PolicyRule[] = [
  {
    id: 'POL-001',
    category: 'LVR',
    title: 'Standard Residential LVR',
    description: 'Maximum LVR for standard residential properties in Metro postcodes.',
    threshold: '80%',
    status: 'Active',
    version: '2.4.1',
    lastUpdated: '2024-01-15'
  },
  {
    id: 'POL-002',
    category: 'Postcode',
    title: 'Category 3 Restriction',
    description: 'Postcodes identified as high density or mining towns require escalation.',
    threshold: 'N/A',
    status: 'Active',
    version: '1.0.5',
    lastUpdated: '2024-03-22'
  },
  {
    id: 'POL-003',
    category: 'Servicing',
    title: 'Service Proxy Minimum',
    description: 'A minimum net income surplus of $2,500/mo after benchmark living expenses.',
    threshold: '$2,500',
    status: 'Active',
    version: '3.1.0',
    lastUpdated: '2024-04-10'
  }
];

for(let i=4; i<=20; i++) {
    const cats: PolicyRule['category'][] = ['Postcode', 'LVR', 'Servicing', 'Credit', 'General'];
    DUMMY_POLICIES.push({
        id: `POL-00${i}`,
        category: cats[i % 5],
        title: `Policy Rule ${i}`,
        description: `automated policy parameter for lending criteria set ${i}.`,
        threshold: i % 2 === 0 ? '75%' : 'N/A',
        status: 'Active',
        version: `1.${i}.0`,
        lastUpdated: '2024-04-30'
    });
}

export const DUMMY_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'LOG-001',
    timestamp: '2024-05-12T10:00:00Z',
    applicationId: 'APP-001',
    action: 'Data Captured',
    layer: 'Capture',
    actor: 'Mystro-System',
    policyVersion: 'v2.4',
    details: 'Initial JSON capture successful from webhook.'
  },
  {
    id: 'LOG-002',
    timestamp: '2024-05-12T10:00:15Z',
    applicationId: 'APP-001',
    action: 'Policy Assessment',
    layer: 'Decision',
    actor: 'APICKLE-AI',
    policyVersion: 'v2.4',
    details: 'LVR and Postcode check passed.'
  }
];

for(let i=3; i<=15; i++) {
    DUMMY_AUDIT_LOGS.push({
        id: `LOG-00${i}`,
        timestamp: new Date().toISOString(),
        applicationId: `APP-00${(i % 12) + 1}`,
        action: 'System Validation',
        layer: 'System',
        actor: 'Admin',
        policyVersion: 'v2.4',
        details: 'Automated health check on decision path.'
    });
}
