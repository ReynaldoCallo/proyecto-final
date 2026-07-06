import TouristMap from '../components/TouristMap/TouristMap';
import { useLanguage } from '../contexts/LanguageContext/LanguageContext';

function MapPage() {
  const { t } = useLanguage();
  return (
    <section className="section page">
      <h1>{t('map')}</h1>
      <TouristMap />
    </section>
  );
}

export default MapPage;
