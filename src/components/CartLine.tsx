import { itemRemoved, quantityChanged } from '../store/cartSlice';
import type { CartLineData } from '../store/selectors';
import { useAppDispatch } from '../store/store';
import { formatPrice } from '../utils/formatPrice';

interface CartLineProps {
  line: CartLineData;
}

export function CartLine({ line }: CartLineProps) {
  const dispatch = useAppDispatch();
  const { id, title, image, price, quantity } = line;

  return (
    <li>
      <img src={image} alt="" width={100} />
      <h3>{title}</h3>
      <p>{formatPrice(price)}</p>
      <button
        type="button"
        aria-label={`Decrease: ${title}`}
        disabled={quantity === 1}
        onClick={() => dispatch(quantityChanged({ id, quantity: quantity - 1 }))}
      >
        -
      </button>
      <span>{quantity}</span>
      <button
        type="button"
        aria-label={`Increase: ${title}`}
        onClick={() => dispatch(quantityChanged({ id, quantity: quantity + 1 }))}
      >
        +
      </button>
      <button
        type="button"
        aria-label={`Remove: ${title}`}
        onClick={() => dispatch(itemRemoved(id))}
      >
        Remove
      </button>
    </li>
  );
}
