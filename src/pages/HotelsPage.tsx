import CardHotel from '../components/CardHotel/CardHotel';
import { useLanguage } from '../contexts/LanguageContext/LanguageContext';
import { hoteles } from '../data/tourismData';

function HotelsPage() {
  const { t } = useLanguage();
  return (
    <section className="section page">
      <h1>{t('hotels')}</h1>
      <div className="grid cards-grid">{hoteles.map((hotel) => <CardHotel key={hotel.id} hotel={hotel} />)}</div>
    </section>
  );
}

export default HotelsPage;
