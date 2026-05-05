import type { AIInsight } from '@/models';

export const aiInsights: AIInsight[] = [
  {
    id: 'INS-001',
    title: 'Compounding Regulatory Exposure — PDPA + API Security',
    summary:
      'Risk correlation analysis has identified a high-probability compounding scenario between RSK-0002 (PDPA Non-Compliance) and RSK-0004 (API Security — BOLA). If both risks materialise within the same incident window, the regulatory and reputational consequences escalate non-linearly beyond the sum of individual risk scores.',
    riskPattern:
      'An API security breach via the BOLA vulnerability (RSK-0004) could expose the same customer PII records that are already in non-compliant retention status (RSK-0002). A single exploitation event could simultaneously trigger PDPA enforcement action and a cybersecurity incident report to BNM — a dual regulatory breach.',
    recommendedActions: [
      'Prioritise RSK-0004 endpoint patching above all other security tasks — treat as a P0 incident-level delivery.',
      'Engage legal counsel to assess whether voluntary PDPA disclosure becomes mandatory if RSK-0004 is confirmed exploited.',
      'Implement real-time anomaly detection on the 12 affected API endpoints to detect exploitation attempts while patches are applied.',
      'Run a tabletop exercise simulating a dual PDPA + cyber incident to validate the incident response playbook.',
    ],
    affectedRisks: ['RSK-0002', 'RSK-0004'],
    confidence: 0.87,
    generatedAt: '2025-04-22T07:00:00Z',
    category: 'security',
    severity: 'critical',
    executiveSummary:
      'A critical compounding regulatory risk has been detected. Two active risks — a data retention breach and an API vulnerability — could combine into a single high-severity incident affecting 2.3M customer records. Immediate remediation of the API vulnerability is the highest-priority action.',
  },
  {
    id: 'INS-002',
    title: 'Infrastructure Resilience Gap — Single Point of Failure Cluster',
    summary:
      'Pattern analysis of RSK-0001 (CBS Unavailability) and RSK-0011 (Outdated BCP Runbooks) reveals a compounding operational resilience gap. The core banking system lacks tested disaster recovery, and the runbooks required to execute recovery are outdated — creating a double failure risk during any outage scenario.',
    riskPattern:
      'During a CBS outage, the recovery team would be operating from 2022-era runbooks that do not account for the current hybrid cloud and EKS architecture. This could extend actual Recovery Time Objective (RTO) by an estimated 40-70% beyond the documented target, breaching BNM business continuity requirements.',
    recommendedActions: [
      'Accelerate DR site provisioning for CBS to Q2 2025 — the June regulatory window is a hard deadline.',
      'Initiate BCP runbook update as a parallel workstream, not a sequential one.',
      'Conduct a live DR drill in the updated staging environment before production cutover.',
      'Implement automated RTO monitoring with alerts if recovery time in drills exceeds the 15-minute target.',
    ],
    affectedRisks: ['RSK-0001', 'RSK-0011'],
    confidence: 0.82,
    generatedAt: '2025-04-21T07:00:00Z',
    category: 'operational',
    severity: 'high',
    executiveSummary:
      'The primary operational risk is amplified by outdated recovery documentation. In the event of a core banking outage, the organisation may not be able to recover within the regulatory and SLA requirements. Parallel remediation of both risks is recommended rather than sequential prioritisation.',
  },
  {
    id: 'INS-003',
    title: 'Revenue Risk Concentration — Q3 Product Delivery',
    summary:
      'The 6-week delay in the Digital Lending Module (RSK-0006) is correlated with the unresolved CBS infrastructure risk (RSK-0001). The technical dependency between the lending module and the core banking integration means the delivery delay will persist until RSK-0001 remediation progresses. This creates a feedback loop where infrastructure risk blocks revenue delivery.',
    riskPattern:
      'The Digital Lending Module requires stable CBS API connectivity for real-time credit decisioning. Until the CBS infrastructure is stabilised (DR site + failover testing), any integration testing for the lending module carries a high risk of false failures and wasted sprint cycles.',
    recommendedActions: [
      'Sequence CBS stabilisation as a prerequisite for lending module integration testing.',
      'Request a dedicated CBS integration environment for the lending team to decouple delivery from production risk.',
      'Explore mock/contract testing for lending module integration to allow parallel development.',
      'Present the sequencing trade-off to the board — Q3 revenue target is contingent on Q2 infrastructure delivery.',
    ],
    affectedRisks: ['RSK-0001', 'RSK-0006'],
    confidence: 0.79,
    generatedAt: '2025-04-20T07:00:00Z',
    category: 'delivery',
    severity: 'high',
    executiveSummary:
      'The Q3 revenue target of RM 8M is at risk due to a technical dependency between the Digital Lending Module and unstable core banking infrastructure. Resolving the infrastructure risk is the critical path to unlocking the revenue opportunity. The board should be aware that these two risks are linked, not independent.',
  },
  {
    id: 'INS-004',
    title: 'Cloud Security Blind Spot — SOC Coverage Gap',
    summary:
      'The SOC coverage gap for EKS and Lambda environments (RSK-0008) combined with unpatched Kubernetes CVEs (RSK-0010) creates a compound cloud security risk. Attackers targeting the EKS cluster would operate in an environment with neither detection nor patching controls.',
    riskPattern:
      'Threat intelligence correlation shows that cryptomining and IAM privilege escalation attacks against EKS clusters have increased 340% in SEA in Q1 2025. The combination of EOL Kubernetes version and no SOC visibility creates an undetected attack window that could persist for weeks before discovery.',
    recommendedActions: [
      'Treat RSK-0010 (EKS upgrade) as a security priority, not just an operational one — reschedule from May to April.',
      'Deploy AWS GuardDuty as an interim compensating control while Splunk integration is completed.',
      'Enable Kubernetes audit logging and configure CloudTrail alerts for suspicious IAM API calls.',
      'Request SecureNexus to prioritise cloud workload detection rules in the next SOC playbook update.',
    ],
    affectedRisks: ['RSK-0008', 'RSK-0010'],
    confidence: 0.84,
    generatedAt: '2025-04-19T07:00:00Z',
    category: 'security',
    severity: 'high',
    executiveSummary:
      'A cloud security blind spot has been identified where production Kubernetes workloads are running on an unpatched, EOL version without SOC monitoring coverage. This combination creates an undetected attack window. Immediate deployment of AWS GuardDuty as a compensating control is recommended pending full SIEM integration.',
  },
];
