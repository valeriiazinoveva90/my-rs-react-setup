import { selectCount, selectTotal } from '../store/selectors';
import { useAppSelector } from '../store/store';
import { formatPrice } from '../utils/formatPrice';

export function CartSummary() {
  const count = useAppSelector(selectCount);
  const total = useAppSelector(selectTotal);
  const hasProducts = useAppSelector((state) => state.products.list.length > 0);

  return (
    <aside aria-label="Cart summary">
      <p>Items: {count}</p>
      <p>Total: {hasProducts ? formatPrice(total) : '...'}</p>
    </aside>
  );
}
