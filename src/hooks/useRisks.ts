'use client';

import { useState, useEffect, useCallback } from 'react';
import { riskService, type RiskFilters } from '@/services/riskService';
import type { Risk } from '@/models';

export function useRisks(initialFilters?: RiskFilters) {
  const [risks, setRisks] = useState<Risk[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<RiskFilters>(initialFilters ?? {});

  const fetchRisks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await riskService.getAll(filters);
      setRisks(data);
    } catch {
      setError('Failed to load risks. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchRisks();
  }, [fetchRisks]);

  return { risks, loading, error, filters, setFilters, refetch: fetchRisks };
}

export function useRisk(id: string) {
  const [risk, setRisk] = useState<Risk | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const data = await riskService.getById(id);
        setRisk(data ?? null);
        if (!data) setError('Risk not found.');
      } catch {
        setError('Failed to load risk.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  return { risk, loading, error };
}
