import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { App } from '../App';
import { mockApi, mockBrokenApi } from '../tests/mockApi';

function renderAt(url: string) {
  render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('CatalogPage list', () => {
  it('shows Loading and then the characters of the page', async () => {
    mockApi();
    renderAt('/?page=1');
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(await screen.findByRole('link', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByText('Page 1 of 2')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
  });

  it('loads the next page', async () => {
    const fetchMock = mockApi();
    const user = userEvent.setup();
    renderAt('/?page=1');
    await user.click(await screen.findByRole('button', { name: 'Next' }));
    expect(await screen.findByRole('link', { name: 'Morty Smith' })).toBeInTheDocument();
    expect(screen.getByText('Page 2 of 2')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
    expect(String(fetchMock.mock.lastCall?.[0])).toContain('page=2');
  });
});

describe('CatalogPage search', () => {
  it('searches from page 1 and trims spaces', async () => {
    const fetchMock = mockApi();
    const user = userEvent.setup();
    renderAt('/?page=2');
    await screen.findByRole('link', { name: 'Morty Smith' });
    await user.type(screen.getByRole('textbox', { name: 'Search by name' }), ' rick {Enter}');
    expect(await screen.findByRole('link', { name: 'Rick Sanchez' })).toBeInTheDocument();
    const url = new URL(String(fetchMock.mock.lastCall?.[0]));
    expect(url.searchParams.get('page')).toBe('1');
    expect(url.searchParams.get('name')).toBe('rick');
  });

  it('shows Nothing found when the API answers 404', async () => {
    mockApi();
    renderAt('/?page=1&search=qwerty');
    expect(await screen.findByText('Nothing found')).toBeInTheDocument();
  });

  it('shows an error when the API fails', async () => {
    mockBrokenApi();
    renderAt('/?page=1');
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not load characters');
  });
});
