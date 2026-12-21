export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
  origin: { name: string };
  location: { name: string };
}

export interface CharactersPage {
  info: { pages: number };
  results: Character[];
}

const API_URL = 'https://rickandmortyapi.com/api/character/';

export async function fetchCharacters(
  page: number,
  search: string,
  signal: AbortSignal,
): Promise<CharactersPage> {
  const params = new URLSearchParams({ page: String(page) });
  if (search) {
    params.set('name', search);
  }
  const response = await fetch(`${API_URL}?${params.toString()}`, { signal });
  if (response.status === 404) {
    return { info: { pages: 0 }, results: [] };
  }
  if (!response.ok) {
    throw new Error('Could not load characters. Please try again.');
  }
  return response.json();
}
