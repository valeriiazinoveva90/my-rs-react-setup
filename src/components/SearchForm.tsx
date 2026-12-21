import { useState, type SubmitEvent } from 'react';

interface SearchFormProps {
  initialValue: string;
  onSearch: (value: string) => void;
}

export function SearchForm({ initialValue, onSearch }: SearchFormProps) {
  const [value, setValue] = useState(initialValue);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <label htmlFor="search">Search by name</label>
      <input
        type="text"
        id="search"
        placeholder="Search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}
