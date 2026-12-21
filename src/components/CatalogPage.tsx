import { Outlet } from 'react-router';
import { CharacterList } from './CharacterList';
import { SearchForm } from './SearchForm';
import { Pagination } from './Pagination';
import { useCatalogParams } from '../hooks/useCatalogParams';
import { useCharacters } from '../hooks/useCharacters';

export function CatalogPage() {
  const { page, search, setPage, setSearch } = useCatalogParams();
  const { data, error, isLoading } = useCharacters(page, search);

  return (
    <section className="catalog">
      <div>
        <h2>Characters</h2>
        <SearchForm key={search} initialValue={search} onSearch={setSearch} />
        {isLoading && <p>Loading...</p>}
        {error && <p role="alert">{error}</p>}
        {!isLoading && !error && data?.results.length === 0 && <p>Nothing found</p>}
        {!isLoading && !error && data && data.results.length > 0 && (
          <>
            <CharacterList characters={data.results} />
            <Pagination page={page} totalPages={data.info.pages} onPageChange={setPage} />
          </>
        )}
      </div>
      <Outlet />
    </section>
  );
}
