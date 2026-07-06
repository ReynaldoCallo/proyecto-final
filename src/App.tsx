import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AboutPage from './pages/AboutPage';
import AdminPage from './pages/AdminPage';
import ContactPage from './pages/ContactPage';
import EventsPage from './pages/EventsPage';
import GalleryPage from './pages/GalleryPage';
import HomePage from './pages/HomePage';
import HotelsPage from './pages/HotelsPage';
import LugarDetailPage from './pages/LugarDetailPage';
import LugaresPage from './pages/LugaresPage';
import MapPage from './pages/MapPage';
import ProfilePage from './pages/ProfilePage';
import RestaurantsPage from './pages/RestaurantsPage';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/lugares" element={<LugaresPage />} />
        <Route path="/lugares/:id" element={<LugarDetailPage />} />
        <Route path="/hoteles" element={<HotelsPage />} />
        <Route path="/restaurantes" element={<RestaurantsPage />} />
        <Route path="/eventos" element={<EventsPage />} />
        <Route path="/galeria" element={<GalleryPage />} />
        <Route path="/mapa" element={<MapPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="/acerca" element={<AboutPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/perfil" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}

export default App;
