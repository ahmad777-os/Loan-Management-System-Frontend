import { useState, useEffect, useCallback } from "react";

export function useFetch(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Wrap fetchFn with useCallback and include fetchFn and any additional deps
  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchFn();
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [fetchFn, ...deps]); // ✅ include fetchFn and spread additional dependencies

  // Run on mount or when execute changes
  useEffect(() => {
    execute();
  }, [execute]);

  return { data, loading, error, refetch: execute };
}