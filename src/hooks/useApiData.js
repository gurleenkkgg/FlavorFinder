import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for managing asynchronous API calls outside of UI components.
 *
 * @param {Function} fetchFunction - Async API function to execute.
 * @param {*} params - Parameter(s) passed to fetchFunction.
 * @param {boolean} immediate - Whether to fetch automatically on mount/param change.
 * @returns {{ data: *, loading: boolean, error: string|null, refetch: Function }}
 */
const useApiData = (fetchFunction, params = undefined, immediate = true) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(immediate));
  const [error, setError] = useState(null);

  const execute = useCallback(
    async (overrideParams) => {
      const targetParams = overrideParams !== undefined ? overrideParams : params;
      setLoading(true);
      setError(null);
      try {
        const result = await fetchFunction(targetParams);
        setData(result);
        return result;
      } catch (err) {
        const message = err?.message || 'Something went wrong while fetching data.';
        setError(message);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [fetchFunction, params]
  );

  useEffect(() => {
    if (!immediate) return undefined;

    let isActive = true;

    const runFetch = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchFunction(params);
        if (isActive) {
          setData(result);
        }
      } catch (err) {
        if (isActive) {
          setError(err?.message || 'Something went wrong while fetching data.');
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    runFetch();

    return () => {
      isActive = false;
    };
  }, [fetchFunction, params, immediate]);

  return { data, loading, error, refetch: execute };
};

export default useApiData;
