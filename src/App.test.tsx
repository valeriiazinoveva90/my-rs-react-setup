import { screen } from '@testing-library/react';
import { mockApi } from './tests/mockApi';
import { renderAt } from './tests/renderAt';

describe('App routes', () => {
  beforeEach(() => {
    mockApi();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders products page inside layout', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { name: 'Mini-shop' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Products' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Products' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Cart' })).toBeInTheDocument();
  });

  it('renders the cart page', () => {
    renderAt('/cart');
    expect(screen.getByRole('heading', { name: 'Cart' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Products' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Cart' })).toBeInTheDocument();
  });

  it('renders not found page if route does not exist', () => {
    renderAt('/qwerty');
    expect(screen.getByRole('heading', { name: /page is not found/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Products' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Cart' })).toBeInTheDocument();
  });
});
