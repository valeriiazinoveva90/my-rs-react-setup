import { configureStore } from '@reduxjs/toolkit';
import { productsReducer } from './productsSlice';
import { cartReducer } from './cartSlice';
import { useDispatch, useSelector } from 'react-redux';

export function createStore() {
  return configureStore({
    reducer: { products: productsReducer, cart: cartReducer },
  });
}

type AppStore = ReturnType<typeof createStore>;
export type RootState = ReturnType<AppStore['getState']>;

export const useAppDispatch = useDispatch.withTypes<AppStore['dispatch']>();
export const useAppSelector = useSelector.withTypes<RootState>();
