import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { App } from '../App.tsx';

it('shows the card after a search', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText(/city/iu), 'Paris');
  await user.selectOptions(screen.getByLabelText(/units/iu), 'imperial');
  await user.click(screen.getByRole('button', { name: /search/iu }));
  expect(screen.getByRole('heading', { name: 'Paris' })).toBeInTheDocument();
  expect(screen.getByText(/°F/u)).toBeInTheDocument();
});

it('shows the fallback after Crash and recovers after Try again', async () => {
  const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: /crash/iu }));
  expect(screen.getByRole('alert')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: /try again/iu }));
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  spy.mockRestore();
});

it('shows a hint before any search', () => {
  render(<App />);
  expect(screen.getByText(/search for a city/iu)).toBeInTheDocument();
});
