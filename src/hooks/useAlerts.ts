'use client';

import { useState, useEffect } from 'react';
import { alertService } from '@/services/alertService';
import type { Alert } from '@/models';

export function useAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    alertService.getAll().then((data) => {
      setAlerts(data);
      setLoading(false);
    });
  }, []);

  const unreadCount = alerts.filter((a) => !a.isRead).length;
  const activeCount = alerts.filter((a) => !a.isResolved).length;

  return { alerts, loading, unreadCount, activeCount };
}
