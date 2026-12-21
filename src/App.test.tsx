import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { App } from './App';

function renderAt(url: string) {
  render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  );
}

describe('App routes', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(Response.json({ info: { pages: 1 }, results: [] }))),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('shows the layout heading on the catalog page', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { name: 'Character Catalog' })).toBeInTheDocument();
  });

  it('shows the About page', () => {
    renderAt('/about');
    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
  });

  it('shows 404 with a link back for an unknown URL', () => {
    renderAt('/qwerty');
    expect(screen.getByRole('heading', { name: '404 - Page Not Found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to catalog' })).toBeInTheDocument();
  });

  it('shows 404 for an extra part after a known page', () => {
    renderAt('/about/x');
    expect(screen.getByRole('heading', { name: '404 - Page Not Found' })).toBeInTheDocument();
  });
});
