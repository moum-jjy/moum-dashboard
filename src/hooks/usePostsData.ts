import { useState, useEffect, useCallback } from 'react';
import type { Post } from '../types';

/**
 * 게시글 데이터를 가져오는 커스텀 훅
 * JSONPlaceholder의 무료 API를 사용합니다.
 */
export function usePostsData() {
  const [data, setData] = useState<Post[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    const controller = new AbortController();

    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        'https://jsonplaceholder.typicode.com/posts?_limit=20',
        { signal: controller.signal }
      );

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const json: Post[] = await res.json();
      setData(json);
    } catch (err) {
      if (err instanceof Error && err.name !== 'AbortError') {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }

    return () => controller.abort();
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
