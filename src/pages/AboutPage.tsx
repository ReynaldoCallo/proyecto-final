import { FaBrain, FaGlobeAmericas, FaMapSigns } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext/LanguageContext';

function AboutPage() {
  const { t } = useLanguage();
  return (
    <section className="section page">
      <h1>{t('about')}</h1>
      <p className="lead">{t('projectText')}</p>
      <div className="grid feature-grid">
        <article><FaBrain /><h3>Inteligencia turistica</h3><p>Datos organizados para planificar rutas, servicios y experiencias.</p></article>
        <article><FaMapSigns /><h3>Gestion integral</h3><p>Mapa, galeria, hoteles, restaurantes, eventos y destinos en una arquitectura escalable.</p></article>
        <article><FaGlobeAmericas /><h3>Accesibilidad</h3><p>Temas, idioma y tamaño de letra administrados globalmente con Context API.</p></article>
      </div>
    </section>
  );
}

export default AboutPage;
