import type { Character } from '../api/characters';

interface CharacterListProps {
  characters: Character[];
}
export function CharacterList({ characters }: CharacterListProps) {
  return (
    <ul className="character-list">
      {characters.map((character) => (
        <li key={character.id}>{character.name}</li>
      ))}
    </ul>
  );
}
