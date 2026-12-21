import { render, screen, within } from '@testing-library/react';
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

function getDetails() {
  return screen.getByRole('complementary', { name: 'Character details' });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('CharacterDetails open and close', () => {
  it('shows no details on the first load', async () => {
    mockApi();
    renderAt('/?page=1');
    await screen.findByRole('link', { name: 'Rick Sanchez' });
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });

  it('opens the details and keeps page and search in the link', async () => {
    mockApi();
    const user = userEvent.setup();
    renderAt('/?page=1&search=rick');
    const link = await screen.findByRole('link', { name: 'Rick Sanchez' });
    expect(link).toHaveAttribute('href', '/character/1?page=1&search=rick');
    await user.click(link);
    const details = getDetails();
    expect(
      await within(details).findByRole('heading', { name: 'Rick Sanchez' }),
    ).toBeInTheDocument();
    expect(within(details).getByText('Citadel of Ricks')).toBeInTheDocument();
  });

  it('closes the details and keeps page and search', async () => {
    mockApi();
    const user = userEvent.setup();
    renderAt('/character/1?page=1&search=rick');
    const close = within(getDetails()).getByRole('link', { name: 'Close' });
    expect(close).toHaveAttribute('href', '/?page=1&search=rick');
    await user.click(close);
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
    expect(await screen.findByRole('link', { name: 'Rick Sanchez' })).toBeInTheDocument();
  });
});

describe('CharacterDetails loading and errors', () => {
  it('shows Loading in the details panel and then the character', async () => {
    mockApi();
    renderAt('/character/1?page=1');
    expect(within(getDetails()).getByText('Loading...')).toBeInTheDocument();
    const heading = await within(getDetails()).findByRole('heading', { name: 'Rick Sanchez' });
    expect(heading).toBeInTheDocument();
  });

  it.each(['/character/abc?page=1', '/character/99999?page=1'])(
    'shows Character not found for %s',
    async (url) => {
      mockApi();
      renderAt(url);
      expect(await within(getDetails()).findByText('Character not found')).toBeInTheDocument();
    },
  );

  it('shows an error when the API fails', async () => {
    mockBrokenApi();
    renderAt('/character/1?page=1');
    const alert = await within(getDetails()).findByRole('alert');
    expect(alert).toHaveTextContent('Could not load the character');
  });
});
