import { useState, useEffect, useCallback } from 'react';
import type { CurrencyData } from '../types';

/* ── 시뮬레이션 데이터 ── */
const simulatedCurrency: CurrencyData = {
  base: 'KRW',
  date: new Date().toISOString().split('T')[0],
  rates: [
    { code: 'USD', name: '미국 달러', rate: 1345.20, change: -0.8 },
    { code: 'EUR', name: '유로', rate: 1478.50, change: 0.3 },
    { code: 'JPY', name: '일본 엔 (100)', rate: 892.10, change: -1.2 },
    { code: 'GBP', name: '영국 파운드', rate: 1712.80, change: 0.5 },
    { code: 'CNY', name: '중국 위안', rate: 185.40, change: -0.1 },
  ],
};

/**
 * 환율 데이터를 가져오는 커스텀 훅
 * 실제 프로젝트에서는 fetch()를 사용하여 환율 API를 호출합니다.
 */
export function useCurrencyData() {
  const [data, setData] = useState<CurrencyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    let cancelled = false;

    try {
      setLoading(true);
      setError(null);

      // 실제 API 호출 시:
      // const res = await fetch('https://api.exchangerate-api.com/v4/latest/KRW');
      // const json = await res.json();

      // 시뮬레이션: 네트워크 지연을 모사
      await new Promise(resolve => setTimeout(resolve, 600));

      if (!cancelled) {
        // 약간의 랜덤 변화를 추가
        setData({
          ...simulatedCurrency,
          date: new Date().toISOString().split('T')[0],
          rates: simulatedCurrency.rates.map(rate => ({
            ...rate,
            rate: Math.round((rate.rate + (Math.random() - 0.5) * 10) * 100) / 100,
          })),
        });
      }
    } catch (err) {
      if (!cancelled) {
        setError(err instanceof Error ? err.message : '환율 데이터 로딩 실패');
      }
    } finally {
      if (!cancelled) {
        setLoading(false);
      }
    }

    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
