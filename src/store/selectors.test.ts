import { selectCartLines, selectCount, selectTotal } from './selectors';

const backpack = { id: 1, title: 'Backpack', price: 10, image: 'backpack.png' };
const shirt = { id: 2, title: 'T-shirt', price: 5.5, image: 't-shirt.png' };

const state = {
  products: { list: [backpack, shirt], isLoading: false, error: null },
  cart: {
    items: [
      { id: 1, quantity: 2 },
      { id: 2, quantity: 1 },
    ],
  },
};

describe('cartSelectors', () => {
  it('count all items', () => {
    expect(selectCount(state)).toBe(3);
  });

  it('calculate total', () => {
    expect(selectTotal(state)).toBe(25.5);
  });

  it(`skip item if product doesn't exist`, () => {
    const withUnknown = {
      ...state,
      cart: { items: [{ id: 99, quantity: 1 }] },
    };
    expect(selectCartLines(withUnknown)).toEqual([]);
  });
});
