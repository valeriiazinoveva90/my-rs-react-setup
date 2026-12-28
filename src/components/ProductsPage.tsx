import { useAppSelector } from '../store/store';
import { ProductCard } from './ProductCard';

export function ProductsPage() {
  const { list, isLoading, error } = useAppSelector((state) => state.products);

  return (
    <section>
      <h2>Products</h2>
      {isLoading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}
      <ul>
        {list.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </section>
  );
}
