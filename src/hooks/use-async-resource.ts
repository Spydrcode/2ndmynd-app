import { useEffect, useRef, useState } from 'react';

export function useAsyncResource<T>(loader: () => Promise<T>, reloadKey?: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const loaderRef = useRef(loader);

  useEffect(() => {
    loaderRef.current = loader;
  }, [loader]);

  async function runLoader(refresh = false) {
    if (refresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError(null);

    try {
      const next = await loaderRef.current();
      setData(next);
    } catch (nextError) {
      setError(nextError);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    void runLoader(false);
  }, [reloadKey]);

  return {
    data,
    loading,
    refreshing,
    error,
    refresh: () => runLoader(true),
    setData,
  };
}
