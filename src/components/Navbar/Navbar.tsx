import { NavLink } from 'react-router-dom';
import { FaBars, FaUserCircle } from 'react-icons/fa';
import { useState } from 'react';
import FontSizeSelector from '../FontSizeSelector/FontSizeSelector';
import LanguageSelector from '../LanguageSelector/LanguageSelector';
import ThemeSelector from '../ThemeSelector/ThemeSelector';
import { useLanguage } from '../../contexts/LanguageContext/LanguageContext';

const links = [
  ['/', 'home'],
  ['/lugares', 'places'],
  ['/hoteles', 'hotels'],
  ['/restaurantes', 'restaurants'],
  ['/eventos', 'events'],
  ['/galeria', 'gallery'],
  ['/mapa', 'map'],
  ['/contacto', 'contact'],
  ['/acerca', 'about'],
  ['/admin', 'admin'],
] as const;

function Navbar() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <header className="navbar">
      <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark">PT</span>
        <span>{t('appName')}</span>
      </NavLink>
      <button className="icon-button menu-button" type="button" aria-label="Abrir menu" onClick={() => setOpen((value) => !value)}>
        <FaBars />
      </button>
      <nav className={`nav-links ${open ? 'is-open' : ''}`}>
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} onClick={() => setOpen(false)}>
            {t(label)}
          </NavLink>
        ))}
        <NavLink className="profile-link" to="/perfil" onClick={() => setOpen(false)}>
          <FaUserCircle /> {t('profile')}
        </NavLink>
        <div className="nav-tools">
          <LanguageSelector />
          <ThemeSelector />
          <FontSizeSelector />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
