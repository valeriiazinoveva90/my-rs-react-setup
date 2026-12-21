import { Link, useLocation } from 'react-router';
import type { Character } from '../api/characters';

interface CharacterListProps {
  characters: Character[];
}

export function CharacterList({ characters }: CharacterListProps) {
  const location = useLocation();

  return (
    <ul className="character-list">
      {characters.map((character) => (
        <li key={character.id}>
          <Link to={{ pathname: `/character/${character.id}`, search: location.search }}>
            {character.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
