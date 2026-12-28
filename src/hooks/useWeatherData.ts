import { useState, useEffect, useCallback } from 'react';
import type { WeatherData } from '../types';

/* ── 시뮬레이션 데이터 ── */
const simulatedWeather: WeatherData = {
  city: '서울',
  temperature: 22,
  humidity: 58,
  windSpeed: 3.4,
  condition: '맑음',
  forecast: [
    { date: '월', high: 24, low: 14, condition: '맑음' },
    { date: '화', high: 22, low: 13, condition: '구름' },
    { date: '수', high: 19, low: 11, condition: '비' },
    { date: '목', high: 21, low: 12, condition: '구름' },
    { date: '금', high: 25, low: 15, condition: '맑음' },
    { date: '토', high: 27, low: 17, condition: '맑음' },
    { date: '일', high: 23, low: 14, condition: '구름' },
  ],
};

/**
 * 날씨 데이터를 가져오는 커스텀 훅
 * 실제 프로젝트에서는 fetch()를 사용하여 OpenWeatherMap 등의 API를 호출합니다.
 */
export function useWeatherData() {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    let cancelled = false;

    try {
      setLoading(true);
      setError(null);

      // 실제 API 호출 시:
      // const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=Seoul&appid=${API_KEY}`);
      // const json = await res.json();

      // 시뮬레이션: 네트워크 지연을 모사
      await new Promise(resolve => setTimeout(resolve, 800));

      if (!cancelled) {
        // 약간의 랜덤 변화를 추가하여 새로고침 효과 생성
        const variation = (Math.random() - 0.5) * 4;
        setData({
          ...simulatedWeather,
          temperature: Math.round((simulatedWeather.temperature + variation) * 10) / 10,
          humidity: Math.round(simulatedWeather.humidity + variation),
        });
      }
    } catch (err) {
      if (!cancelled) {
        setError(err instanceof Error ? err.message : '날씨 데이터 로딩 실패');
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
