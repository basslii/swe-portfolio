import { risks, getRiskById, getRisksByCategory, getCriticalRisks } from '@/data/risks';
import type { Risk, RiskSeverity, RiskStatus, RiskCategory } from '@/models';

export interface RiskFilters {
  search?: string;
  severity?: RiskSeverity | 'all';
  status?: RiskStatus | 'all';
  category?: RiskCategory | 'all';
  department?: string;
}

export interface RiskSort {
  field: keyof Risk;
  direction: 'asc' | 'desc';
}

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const riskService = {
  async getAll(filters?: RiskFilters, sort?: RiskSort): Promise<Risk[]> {
    await delay(300);
    let result = [...risks];

    if (filters?.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          r.owner.name.toLowerCase().includes(q),
      );
    }

    if (filters?.severity && filters.severity !== 'all') {
      result = result.filter((r) => r.severity === filters.severity);
    }

    if (filters?.status && filters.status !== 'all') {
      result = result.filter((r) => r.status === filters.status);
    }

    if (filters?.category && filters.category !== 'all') {
      result = result.filter((r) => r.category === filters.category);
    }

    if (filters?.department) {
      result = result.filter((r) => r.department === filters.department);
    }

    if (sort) {
      result.sort((a, b) => {
        const aVal = a[sort.field] as string | number;
        const bVal = b[sort.field] as string | number;
        const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
        return sort.direction === 'asc' ? cmp : -cmp;
      });
    } else {
      result.sort((a, b) => b.riskScore - a.riskScore);
    }

    return result;
  },

  async getById(id: string): Promise<Risk | undefined> {
    await delay(200);
    return getRiskById(id);
  },

  async getByCategory(category: string): Promise<Risk[]> {
    await delay(200);
    return getRisksByCategory(category);
  },

  async getCritical(): Promise<Risk[]> {
    await delay(200);
    return getCriticalRisks();
  },
};
