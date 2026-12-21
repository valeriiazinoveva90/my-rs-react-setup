import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section>
      <h2>404 - Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/?page=1">Back to catalog</Link>
    </section>
  );
}
