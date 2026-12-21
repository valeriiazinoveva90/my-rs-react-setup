import type { Character } from '../api/characters';

export const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'rick.png',
  origin: { name: 'Earth (C-137)' },
  location: { name: 'Citadel of Ricks' },
};

export const morty: Character = { ...rick, id: 2, name: 'Morty Smith' };

function answer(url: URL): Response {
  if (url.pathname === '/api/character/') {
    if (url.searchParams.get('name') === 'qwerty') {
      return new Response('{}', { status: 404 });
    }
    const results = url.searchParams.get('page') === '2' ? [morty] : [rick];
    return Response.json({ info: { pages: 2 }, results });
  }
  if (url.pathname === '/api/character/1') {
    return Response.json(rick);
  }
  return new Response('{}', { status: 404 });
}

export function mockApi() {
  const fetchMock = vi.fn((input: string) => Promise.resolve(answer(new URL(input))));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

export function mockBrokenApi() {
  vi.stubGlobal(
    'fetch',
    vi.fn(() => Promise.resolve(new Response('{}', { status: 500 }))),
  );
}
