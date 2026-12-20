import {useCallback, useEffect, useState} from 'react';
import {getHomeFeed} from '../api/feed.api';
import {HomeFeed} from '../types/feed';

export function useHomeFeed() {
  const [data, setData] = useState<HomeFeed | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await getHomeFeed());
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return {data, loading, error, refetch: load};
}