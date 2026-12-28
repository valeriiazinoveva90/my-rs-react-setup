import type { Product } from '../types';

const API_URL = 'https://fakestoreapi.com/products';

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}
