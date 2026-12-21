import { Link, useLocation, useParams } from 'react-router';
import { useCharacter } from '../hooks/useCharacter';

export function CharacterDetails() {
  const { id } = useParams();
  const location = useLocation();
  const { data, error, isLoading } = useCharacter(Number(id));

  return (
    <aside className="character-details" aria-label="Character details">
      <Link to={{ pathname: '/', search: location.search }}>Close</Link>
      {isLoading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}
      {data && (
        <>
          <img src={data.image} alt="" width={200} height={200} />
          <h3>{data.name}</h3>
          <dl>
            <dt>Status</dt>
            <dd>{data.status}</dd>
            <dt>Species</dt>
            <dd>{data.species}</dd>
            <dt>Gender</dt>
            <dd>{data.gender}</dd>
            <dt>Origin</dt>
            <dd>{data.origin.name}</dd>
            <dt>Location</dt>
            <dd>{data.location.name}</dd>
          </dl>
        </>
      )}
    </aside>
  );
}
