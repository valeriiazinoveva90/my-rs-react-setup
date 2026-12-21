import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { useCatalogParams } from './useCatalogParams';

function renderAt(url: string) {
  return renderHook(() => useCatalogParams(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <MemoryRouter initialEntries={[url]}>{children}</MemoryRouter>
    ),
  });
}

describe('useCatalogParams', () => {
  it.each([
    ['/?page=abc', 1],
    ['/?page=0', 1],
    ['/?page=-3', 1],
    ['/', 1],
    ['/?page=2', 2],
  ])('reads %s as page %i', (url, expected) => {
    const { result } = renderAt(url);
    expect(result.current.page).toBe(expected);
  });

  it('setPage keeps the search', () => {
    const { result } = renderAt('/?page=1&search=rick');
    act(() => result.current.setPage(2));
    expect(result.current.page).toBe(2);
    expect(result.current.search).toBe('rick');
  });

  it('setSearch resets the page to 1', () => {
    const { result } = renderAt('/?page=3');
    act(() => result.current.setSearch('rick'));
    expect(result.current.page).toBe(1);
    expect(result.current.search).toBe('rick');
  });
});
