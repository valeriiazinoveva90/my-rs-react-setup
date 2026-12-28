import { createSelector } from '@reduxjs/toolkit';
import type { Product } from '../types';
import type { RootState } from './store';

export interface CartLineData extends Product {
  quantity: number;
}

const selectItems = (state: RootState) => state.cart.items;
const selectProducts = (state: RootState) => state.products.list;

export const selectCartLines = createSelector([selectItems, selectProducts], (items, products) => {
  const lines: CartLineData[] = [];
  for (const item of items) {
    const product = products.find(({ id }) => id === item.id);
    if (product) {
      lines.push({ ...product, quantity: item.quantity });
    }
  }
  return lines;
});

export const selectCount = (state: RootState) =>
  selectItems(state).reduce((sum, item) => sum + item.quantity, 0);

export const selectTotal = (state: RootState) =>
  selectCartLines(state).reduce((sum, line) => sum + line.price * line.quantity, 0);
