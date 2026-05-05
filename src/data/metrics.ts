import type { RiskTrend, CategoryBreakdown, DepartmentRisk, DashboardMetrics } from '@/models';

export const dashboardMetrics: DashboardMetrics = {
  totalRisks: 12,
  criticalRisks: 3,
  highRisks: 5,
  mediumRisks: 4,
  lowRisks: 0,
  activeAlerts: 7,
  mitigatedThisMonth: 2,
  complianceScore: 68,
  overallRiskScore: 76,
  riskScoreTrend: -4.2,
  financialExposureTotal: 38810000,
  openIncidents: 5,
};

export const riskTrends: RiskTrend[] = [
  { month: 'Oct', critical: 2, high: 4, medium: 6, low: 3, riskScore: 72 },
  { month: 'Nov', critical: 2, high: 5, medium: 5, low: 3, riskScore: 74 },
  { month: 'Dec', critical: 3, high: 5, medium: 6, low: 2, riskScore: 80 },
  { month: 'Jan', critical: 4, high: 6, medium: 5, low: 2, riskScore: 85 },
  { month: 'Feb', critical: 4, high: 6, medium: 5, low: 1, riskScore: 84 },
  { month: 'Mar', critical: 3, high: 5, medium: 5, low: 1, riskScore: 79 },
  { month: 'Apr', critical: 3, high: 5, medium: 4, low: 0, riskScore: 76 },
];

export const categoryBreakdown: CategoryBreakdown[] = [
  {
    category: 'operational',
    count: 3,
    averageScore: 73,
    criticalCount: 1,
    financialExposure: 6200000,
  },
  {
    category: 'financial',
    count: 3,
    averageScore: 69,
    criticalCount: 0,
    financialExposure: 8210000,
  },
  {
    category: 'compliance',
    count: 2,
    averageScore: 74,
    criticalCount: 1,
    financialExposure: 3700000,
  },
  {
    category: 'vendor',
    count: 1,
    averageScore: 78,
    criticalCount: 0,
    financialExposure: 3200000,
  },
  {
    category: 'delivery',
    count: 1,
    averageScore: 76,
    criticalCount: 0,
    financialExposure: 8000000,
  },
  {
    category: 'security',
    count: 2,
    averageScore: 83,
    criticalCount: 1,
    financialExposure: 9500000,
  },
  {
    category: 'strategic',
    count: 0,
    averageScore: 0,
    criticalCount: 0,
    financialExposure: 0,
  },
];

export const departmentRisks: DepartmentRisk[] = [
  {
    department: 'Technology',
    riskCount: 4,
    averageScore: 80,
    criticalCount: 2,
    complianceScore: 62,
  },
  {
    department: 'Finance',
    riskCount: 3,
    averageScore: 69,
    criticalCount: 0,
    complianceScore: 74,
  },
  {
    department: 'Legal & Compliance',
    riskCount: 1,
    averageScore: 90,
    criticalCount: 1,
    complianceScore: 55,
  },
  {
    department: 'Procurement',
    riskCount: 2,
    averageScore: 68,
    criticalCount: 0,
    complianceScore: 71,
  },
  {
    department: 'Delivery',
    riskCount: 1,
    averageScore: 76,
    criticalCount: 0,
    complianceScore: 80,
  },
  {
    department: 'Operations',
    riskCount: 1,
    averageScore: 65,
    criticalCount: 0,
    complianceScore: 78,
  },
];

export const monthlyIncidents = [
  { month: 'Oct', incidents: 3, resolved: 2 },
  { month: 'Nov', incidents: 5, resolved: 4 },
  { month: 'Dec', incidents: 4, resolved: 3 },
  { month: 'Jan', incidents: 7, resolved: 5 },
  { month: 'Feb', incidents: 6, resolved: 4 },
  { month: 'Mar', incidents: 5, resolved: 5 },
  { month: 'Apr', incidents: 4, resolved: 2 },
];

export const complianceData = [
  { area: 'PDPA', score: 52, target: 90 },
  { area: 'Cyber Risk', score: 68, target: 85 },
  { area: 'BCP/DR', score: 61, target: 80 },
  { area: 'AML/CFT', score: 82, target: 90 },
  { area: 'ESG', score: 71, target: 85 },
  { area: 'LCR', score: 75, target: 95 },
];

export const vendorRiskData = [
  { vendor: 'Stripe SEA', riskScore: 78, category: 'Payment Gateway', contractValue: 18500000 },
  { vendor: 'SecureNexus', riskScore: 71, category: 'Security SOC', contractValue: 4200000 },
  { vendor: 'AWS', riskScore: 42, category: 'Cloud Infrastructure', contractValue: 32000000 },
  { vendor: 'Oracle', riskScore: 38, category: 'Database Licensing', contractValue: 7800000 },
  { vendor: 'Adyen SEA', riskScore: 35, category: 'Payment Gateway', contractValue: 5600000 },
  { vendor: 'Salesforce', riskScore: 29, category: 'CRM Platform', contractValue: 3100000 },
];
