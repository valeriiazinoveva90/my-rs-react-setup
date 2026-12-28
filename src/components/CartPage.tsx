import { selectCartLines, selectCount } from '../store/selectors';
import { useAppSelector } from '../store/store';
import { CartLine } from './CartLine';

export function CartPage() {
  const lines = useAppSelector(selectCartLines);
  const count = useAppSelector(selectCount);
  const { isLoading, error } = useAppSelector((state) => state.products);

  return (
    <section>
      <h2>Cart</h2>
      {count === 0 && <p>Your cart is empty.</p>}
      {isLoading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}
      <ul>
        {lines.map((line) => (
          <CartLine key={line.id} line={line} />
        ))}
      </ul>
    </section>
  );
}
