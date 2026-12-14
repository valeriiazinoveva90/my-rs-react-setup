import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { App } from '../App.tsx';

it('shows the card after a search', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText(/city/i), 'Paris');
  await user.selectOptions(screen.getByLabelText(/units/i), 'imperial');
  await user.click(screen.getByRole('button', { name: /search/i }));
  expect(screen.getByRole('heading', { name: 'Paris' })).toBeInTheDocument();
  expect(screen.getByText(/°F/)).toBeInTheDocument();
});

it('shows the fallback after Crash and recovers after Try again', async () => {
  const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: /crash/i }));
  expect(screen.getByRole('alert')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: /try again/i }));
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  spy.mockRestore();
});

it('shows a hint before any search', () => {
  render(<App />);
  expect(screen.getByText(/search for a city/iu)).toBeInTheDocument();
});
