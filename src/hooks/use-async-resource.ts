import { useEffect, useRef, useState } from "react";

export function useAsyncResource<T>(
  loader: () => Promise<T>,
  reloadKey?: string,
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const loaderRef = useRef(loader);
  // Track previous reloadKey so we can detect org switches vs. initial mount.
  const prevReloadKeyRef = useRef(reloadKey);

  useEffect(
    () => {
      loaderRef.current = loader;
    },
    [loader],
  );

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

  useEffect(
    () => {
      const keyChanged = prevReloadKeyRef.current !== reloadKey;
      prevReloadKeyRef.current = reloadKey;

      if (keyChanged && reloadKey !== undefined) {
        // Org changed — clear stale data immediately so the previous org's content
        // is not visible while the new org's data loads.
        setData(null);
      }

      void runLoader(false);
    },
    [reloadKey],
  );

  return {
    data,
    loading,
    refreshing,
    error,
    refresh: () => runLoader(true),
    setData,
  };
}
