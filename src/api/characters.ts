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

export async function fetchCharacter(id: number, signal: AbortSignal): Promise<Character> {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('Character not found');
  }
  const response = await fetch(`${API_URL}${id}`, { signal });
  if (response.status === 404) {
    throw new Error('Character not found');
  }
  if (!response.ok) {
    throw new Error('Could not load the character. Please try again.');
  }
  return response.json();
}
