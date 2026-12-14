import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { SearchBar } from '../components/SearchBar.tsx';

it('calls onSearch with the trimmed city and units', async () => {
  const onSearch = vi.fn();
  const user = userEvent.setup();

  render(<SearchBar onSearch={onSearch} />);
  await user.type(screen.getByLabelText(/city/iu), '  Rome ');
  await user.click(screen.getByRole('button', { name: /search/iu }));
  expect(onSearch).toHaveBeenCalledWith('Rome', 'metric');
});

it('does not call onSearch when the city is only spaces', async () => {
  const onSearch = vi.fn();
  const user = userEvent.setup();

  render(<SearchBar onSearch={onSearch} />);
  await user.type(screen.getByLabelText(/city/iu), '  ');
  await user.click(screen.getByRole('button', { name: /search/iu }));
  expect(onSearch).not.toHaveBeenCalled();
});
