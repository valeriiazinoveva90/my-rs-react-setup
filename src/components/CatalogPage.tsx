import { Outlet } from 'react-router';

export function CatalogPage() {
  return (
    <section>
      <h2>Characters</h2>
      <Outlet />
    </section>
  );
}
