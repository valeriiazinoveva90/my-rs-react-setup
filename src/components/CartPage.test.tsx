import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { mockApi } from '../tests/mockApi';
import { renderAt } from '../tests/renderAt';

describe('cart', () => {
  beforeEach(() => {
    mockApi();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it('adds products, changes the quantity and removes them', async () => {
    const user = userEvent.setup();
    renderAt('/');
    await user.click(await screen.findByRole('button', { name: 'Add to cart: Backpack' }));
    await user.click(screen.getByRole('button', { name: 'Add to cart: T-shirt' }));
    await user.click(screen.getByRole('link', { name: 'Cart' }));
    expect(screen.getByText('Total: $15.50')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Increase: Backpack' }));
    expect(screen.getByText('Items: 3')).toBeInTheDocument();
    expect(screen.getByText('Total: $25.50')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Decrease: Backpack' }));
    expect(screen.getByRole('button', { name: 'Decrease: Backpack' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Remove: Backpack' }));
    await user.click(screen.getByRole('button', { name: 'Remove: T-shirt' }));
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  });

  it('restores the cart from localStorage', async () => {
    localStorage.setItem('cart', '[{"id":1,"quantity":2}]');
    renderAt('/cart');
    expect(await screen.findByRole('heading', { name: 'Backpack' })).toBeInTheDocument();
    expect(screen.getByText('Total: $20.00')).toBeInTheDocument();
  });

  it('shows error and keeps the cart if products do not load', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(new Response(null, { status: 500 }))),
    );
    localStorage.setItem('cart', '[{"id":1,"quantity":2}]');
    renderAt('/cart');
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Items: 2')).toBeInTheDocument();
    expect(screen.getByText('Total: ...')).toBeInTheDocument();
  });
});
