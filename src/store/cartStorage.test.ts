import { loadCart, saveCart } from './cartStorage';

describe('cartStorage', () => {
  afterEach(() => {
    localStorage.clear();
  });

  it('load saved cart', () => {
    saveCart([{ id: 1, quantity: 2 }]);
    expect(loadCart()).toEqual([{ id: 1, quantity: 2 }]);
  });

  it('returns empty cart if nothing is saved', () => {
    expect(loadCart()).toEqual([]);
  });

  it('return empty cart if the saved data is broken', () => {
    localStorage.setItem('cart', '{broken');
    expect(loadCart()).toEqual([]);
  });
});
