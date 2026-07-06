import CardRestaurante from '../components/CardRestaurante/CardRestaurante';
import { useLanguage } from '../contexts/LanguageContext/LanguageContext';
import { restaurantes } from '../data/tourismData';

function RestaurantsPage() {
  const { t } = useLanguage();
  return (
    <section className="section page">
      <h1>{t('restaurants')}</h1>
      <div className="grid cards-grid">{restaurantes.map((restaurante) => <CardRestaurante key={restaurante.id} restaurante={restaurante} />)}</div>
    </section>
  );
}

export default RestaurantsPage;
