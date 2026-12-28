import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { ProductsPage } from './components/ProductsPage';
import { CartPage } from './components/CartPage';
import { NotFoundPage } from './components/NotFoundPage';
import { ThemeProvider } from './theme/ThemeContext';

export function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<ProductsPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}
