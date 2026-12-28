import { NavLink, Outlet } from 'react-router';
import { useAppDispatch } from '../store/store';
import { useEffect } from 'react';
import { loadProducts } from '../store/productsSlice';
import { CartSummary } from './CartSummary';

export function Layout() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(loadProducts());
  }, [dispatch]);

  return (
    <>
      <header>
        <h1>Mini-shop</h1>
        <nav>
          <NavLink to="/">Products</NavLink>
          <NavLink to="/cart">Cart</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <CartSummary />
    </>
  );
}
