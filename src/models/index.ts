export type RiskSeverity = 'critical' | 'high' | 'medium' | 'low' | 'info';
export type RiskStatus = 'open' | 'in_progress' | 'mitigated' | 'accepted' | 'closed';
export type RiskCategory =
  | 'operational'
  | 'financial'
  | 'compliance'
  | 'vendor'
  | 'delivery'
  | 'security'
  | 'strategic';
export type AlertType = 'breach' | 'escalation' | 'threshold' | 'ai_detected' | 'compliance';
export type Department =
  | 'Technology'
  | 'Finance'
  | 'Operations'
  | 'Legal & Compliance'
  | 'Procurement'
  | 'Delivery'
  | 'Executive';

export interface Stakeholder {
  id: string;
  name: string;
  role: string;
  department: Department;
  email: string;
  avatar?: string;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  detail: string;
}

export interface MitigationAction {
  id: string;
  description: string;
  owner: string;
  dueDate: string;
  status: 'pending' | 'in_progress' | 'completed';
}

export interface Risk {
  id: string;
  title: string;
  description: string;
  category: RiskCategory;
  severity: RiskSeverity;
  status: RiskStatus;
  probability: number;
  impact: number;
  riskScore: number;
  owner: Stakeholder;
  department: Department;
  createdAt: string;
  updatedAt: string;
  dueDate: string;
  tags: string[];
  mitigationPlan: string;
  mitigationActions: MitigationAction[];
  relatedRisks: string[];
  auditTrail: AuditEntry[];
  aiRecommendation: string;
  financialExposure?: number;
  regulatoryReference?: string;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  type: AlertType;
  severity: RiskSeverity;
  relatedRiskId?: string;
  relatedRiskTitle?: string;
  timestamp: string;
  isRead: boolean;
  isResolved: boolean;
  resolvedAt?: string;
  assignee?: string;
}

export interface DashboardMetrics {
  totalRisks: number;
  criticalRisks: number;
  highRisks: number;
  mediumRisks: number;
  lowRisks: number;
  activeAlerts: number;
  mitigatedThisMonth: number;
  complianceScore: number;
  overallRiskScore: number;
  riskScoreTrend: number;
  financialExposureTotal: number;
  openIncidents: number;
}

export interface RiskTrend {
  month: string;
  critical: number;
  high: number;
  medium: number;
  low: number;
  riskScore: number;
}

export interface CategoryBreakdown {
  category: RiskCategory;
  count: number;
  averageScore: number;
  criticalCount: number;
  financialExposure: number;
}

export interface DepartmentRisk {
  department: Department;
  riskCount: number;
  averageScore: number;
  criticalCount: number;
  complianceScore: number;
}

export interface AIInsight {
  id: string;
  title: string;
  summary: string;
  riskPattern: string;
  recommendedActions: string[];
  affectedRisks: string[];
  confidence: number;
  generatedAt: string;
  category: RiskCategory;
  severity: RiskSeverity;
  executiveSummary: string;
}

export interface ExecutiveReport {
  id: string;
  title: string;
  period: string;
  generatedAt: string;
  overallRiskScore: number;
  totalRisks: number;
  criticalRisks: number;
  mitigatedRisks: number;
  keyRisksToEscalate: Risk[];
  departmentBreakdown: DepartmentRisk[];
  financialExposure: number;
  complianceScore: number;
  executiveSummary: string;
  recommendations: string[];
  trendDirection: 'improving' | 'stable' | 'deteriorating';
}

export interface VendorRisk {
  vendorId: string;
  vendorName: string;
  category: string;
  riskScore: number;
  contractValue: number;
  renewalDate: string;
  complianceStatus: 'compliant' | 'partial' | 'non_compliant';
  lastAuditDate: string;
}
