import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import type { Units } from './types';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CrashButton } from './components/CrashButton';

export interface Search {
  city: string;
  units: Units;
}

export function App() {
  const [search, setSearch] = useState<Search | null>(null);

  const handleSearch = (city: string, units: Units) => {
    setSearch({ city, units });
  };

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <ErrorBoundary>
        <section aria-label="Search bar">
          <SearchBar onSearch={handleSearch} />
        </section>
        <section aria-label="Weather card">
          {search ? (
            <WeatherCard name={search.city} temperature={5} units={search.units} code={3} />
          ) : (
            <p>Search for a city to see the weather.</p>
          )}
        </section>
        <CrashButton />
      </ErrorBoundary>
    </main>
  );
}
