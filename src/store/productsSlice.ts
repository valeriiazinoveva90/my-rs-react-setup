import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getProducts } from '../api/products';
import type { Product } from '../types';

interface ProductsState {
  list: Product[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ProductsState = { list: [], isLoading: false, error: null };

export const loadProducts = createAsyncThunk('products/load', getProducts);

const productsSlice = createSlice({
  name: 'Products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loadProducts.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(loadProducts.fulfilled, (state, action) => {
      state.isLoading = false;
      state.list = action.payload;
    });
    builder.addCase(loadProducts.rejected, (state) => {
      state.isLoading = false;
      state.error = `Couldn't load products.`;
    });
  },
});

export const productsReducer = productsSlice.reducer;
