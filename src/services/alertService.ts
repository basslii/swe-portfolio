import { alerts } from '@/data/alerts';
import type { Alert } from '@/models';

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const alertService = {
  async getAll(): Promise<Alert[]> {
    await delay(200);
    return [...alerts].sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    );
  },

  async getUnread(): Promise<Alert[]> {
    await delay(200);
    return alerts.filter((a) => !a.isRead);
  },

  async getActive(): Promise<Alert[]> {
    await delay(200);
    return alerts.filter((a) => !a.isResolved);
  },
};
