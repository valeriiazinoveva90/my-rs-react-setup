import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { CatalogPage } from './components/CatalogPage';
import { AboutPage } from './components/AboutPage';
import { NotFoundPage } from './components/NotFoundPage';
import { CharacterDetails } from './components/CharacterDetails';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<CatalogPage />}>
          <Route path="character/:id" element={<CharacterDetails />} />
        </Route>
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
