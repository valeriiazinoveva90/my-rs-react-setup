import { useEffect, useState } from 'react';
import { fetchCharacters, type CharactersPage } from '../api/characters';

interface LoadResult {
  key: string;
  data: CharactersPage | null;
  error: string | null;
}

export function useCharacters(page: number, search: string) {
  const [result, setResult] = useState<LoadResult | null>(null);
  const key = `${page}|${search}`;

  useEffect(() => {
    const controller = new AbortController();

    fetchCharacters(page, search, controller.signal)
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
  }, [key, page, search]);

  if (result === null || result.key !== key) {
    return { data: null, error: null, isLoading: true };
  }
  return { data: result.data, error: result.error, isLoading: false };
}
