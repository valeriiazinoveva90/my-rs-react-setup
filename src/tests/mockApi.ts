const products = [
  { id: 1, title: 'Backpack', price: 10, image: 'backpack.png' },
  { id: 2, title: 'T-shirt', price: 5.5, image: 't-shirt.png' },
];

export function mockApi() {
  vi.stubGlobal(
    'fetch',
    vi.fn(() => Promise.resolve(Response.json(products))),
  );
}
