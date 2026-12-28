import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem } from '../types';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    itemAdded(state, action: PayloadAction<number>) {
      const item = state.items.find(({ id }) => id === action.payload);
      if (item) {
        item.quantity += 1;
      } else {
        state.items.push({ id: action.payload, quantity: 1 });
      }
    },
    itemRemoved(state, action: PayloadAction<number>) {
      state.items = state.items.filter(({ id }) => id !== action.payload);
    },
    quantityChanged(state, action: PayloadAction<CartItem>) {
      const item = state.items.find(({ id }) => id === action.payload.id);
      if (item && action.payload.quantity >= 1) {
        item.quantity = action.payload.quantity;
      }
    },
  },
});

export const { itemAdded, itemRemoved, quantityChanged } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
