import { useState, type SubmitEvent } from 'react';
import type { Units } from '../types';

interface SearchBarProps {
  onSearch: (city: string, units: Units) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim(), units);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="city">City</label>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        id="city"
        required
        placeholder="Enter city name"
      />
      <label htmlFor="units">Units</label>
      <select
        value={units}
        onChange={(e) => setUnits(e.target.value === 'imperial' ? 'imperial' : 'metric')}
        id="units"
      >
        <option value="metric">Metric</option>
        <option value="imperial">Imperial</option>
      </select>
      <button type="submit">Search</button>
    </form>
  );
}
