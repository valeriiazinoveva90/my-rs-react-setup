import { useEffect, useState } from 'react';
import { fetchCharacter, type Character } from '../api/characters';

interface LoadResult {
  key: string;
  data: Character | null;
  error: string | null;
}

export function useCharacter(id: number) {
  const [result, setResult] = useState<LoadResult | null>(null);
  const key = String(id);

  useEffect(() => {
    const controller = new AbortController();

    fetchCharacter(id, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setResult({ key, data, error: null });
        }
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          const error = err instanceof Error ? err.message : 'Something went wrong';
          setResult({ key, data: null, error });
        }
      });

    return () => controller.abort();
  }, [id, key]);

  if (result === null || result.key !== key) {
    return { data: null, error: null, isLoading: true };
  }
  return { data: result.data, error: result.error, isLoading: false };
}
