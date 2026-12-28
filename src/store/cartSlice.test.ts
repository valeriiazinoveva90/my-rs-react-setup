import type { CartItem } from '../types';
import { cartReducer, itemAdded, itemRemoved, quantityChanged } from './cartSlice';

const cart: { items: CartItem[] } = { items: [{ id: 1, quantity: 1 }] };

describe('cartSlice', () => {
  it('add product with quantity 1', () => {
    expect(cartReducer({ items: [] }, itemAdded(1))).toEqual(cart);
  });

  it('add product with quantity 1 in cart where already exists 1 item', () => {
    expect(cartReducer(cart, itemAdded(1))).toEqual({
      items: [{ id: 1, quantity: 2 }],
    });
  });

  it('change the quantity', () => {
    const next = cartReducer(cart, quantityChanged({ id: 1, quantity: 5 }));
    expect(next).toEqual({ items: [{ id: 1, quantity: 5 }] });
  });

  it('remove product', () => {
    expect(cartReducer(cart, itemRemoved(1))).toEqual({ items: [] });
  });

  it('does not change the quantity below 1', () => {
    expect(cartReducer(cart, quantityChanged({ id: 1, quantity: 0 }))).toEqual(cart);
  });
});
