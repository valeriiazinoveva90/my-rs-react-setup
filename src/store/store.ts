import { configureStore } from '@reduxjs/toolkit';
import { productsReducer } from './productsSlice';
import { cartReducer } from './cartSlice';
import { useDispatch, useSelector } from 'react-redux';
import { loadCart, saveCart } from './cartStorage';

export function createStore() {
  const store = configureStore({
    reducer: { products: productsReducer, cart: cartReducer },
    preloadedState: { cart: { items: loadCart() } },
  });
  store.subscribe(() => saveCart(store.getState().cart.items));
  return store;
}

type AppStore = ReturnType<typeof createStore>;
export type RootState = ReturnType<AppStore['getState']>;

export const useAppDispatch = useDispatch.withTypes<AppStore['dispatch']>();
export const useAppSelector = useSelector.withTypes<RootState>();
