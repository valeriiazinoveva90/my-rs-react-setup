import { itemAdded } from '../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../store/store';
import type { Product } from '../types';
import { formatPrice } from '../utils/formatPrice';

interface ProductCardProps {
  product: Product;
}
export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const quantity = useAppSelector(
    (state) => state.cart.items.find(({ id }) => id === product.id)?.quantity ?? 0,
  );

  return (
    <li>
      <img src={product.image} alt="" width={100} />
      <h3>{product.title}</h3>
      <p>{formatPrice(product.price)}</p>
      <button
        type="button"
        aria-label={`Add to cart: ${product.title}`}
        onClick={() => dispatch(itemAdded(product.id))}
      >
        Add to cart
      </button>
      {quantity > 0 && <p>In cart: {quantity}</p>}
    </li>
  );
}
