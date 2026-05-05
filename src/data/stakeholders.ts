import type { Stakeholder } from '@/models';

export const stakeholders: Stakeholder[] = [
  {
    id: 'stk-001',
    name: 'Amir Hassan',
    role: 'Chief Risk Officer',
    department: 'Executive',
    email: 'a.hassan@acmefintech.com',
  },
  {
    id: 'stk-002',
    name: 'Priya Nair',
    role: 'VP Technology',
    department: 'Technology',
    email: 'p.nair@acmefintech.com',
  },
  {
    id: 'stk-003',
    name: 'David Lim',
    role: 'Head of Compliance',
    department: 'Legal & Compliance',
    email: 'd.lim@acmefintech.com',
  },
  {
    id: 'stk-004',
    name: 'Sarah Okonkwo',
    role: 'Director of Finance',
    department: 'Finance',
    email: 's.okonkwo@acmefintech.com',
  },
  {
    id: 'stk-005',
    name: 'James Tan',
    role: 'Head of Procurement',
    department: 'Procurement',
    email: 'j.tan@acmefintech.com',
  },
  {
    id: 'stk-006',
    name: 'Mei Ling Chow',
    role: 'Delivery Manager',
    department: 'Delivery',
    email: 'ml.chow@acmefintech.com',
  },
  {
    id: 'stk-007',
    name: 'Rajesh Kumar',
    role: 'Senior Security Architect',
    department: 'Technology',
    email: 'r.kumar@acmefintech.com',
  },
  {
    id: 'stk-008',
    name: 'Fatima Al-Rashid',
    role: 'Operations Manager',
    department: 'Operations',
    email: 'f.alrashid@acmefintech.com',
  },
];

export const getStakeholder = (id: string) =>
  stakeholders.find((s) => s.id === id) ?? stakeholders[0];
