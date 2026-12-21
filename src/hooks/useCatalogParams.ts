import { useEffect } from 'react';
import { useSearchParams } from 'react-router';

export function useCatalogParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawPage = Number(searchParams.get('page'));
  const isValidPage = Number.isInteger(rawPage) && rawPage > 0;
  const page = isValidPage ? rawPage : 1;
  const search = searchParams.get('search') ?? '';

  useEffect(() => {
    if (!isValidPage) {
      const next = new URLSearchParams(searchParams);
      next.set('page', '1');
      setSearchParams(next, { replace: true });
    }
  }, [isValidPage, searchParams, setSearchParams]);

  function setPage(nextPage: number) {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
  }

  function setSearch(value: string) {
    const next = new URLSearchParams({ page: '1' });
    if (value) {
      next.set('search', value);
    }
    setSearchParams(next);
  }

  return { page, search, setPage, setSearch };
}
