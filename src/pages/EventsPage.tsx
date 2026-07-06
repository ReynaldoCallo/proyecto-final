import CardEvento from '../components/CardEvento/CardEvento';
import { useLanguage } from '../contexts/LanguageContext/LanguageContext';
import { eventos } from '../data/tourismData';

function EventsPage() {
  const { t } = useLanguage();
  return (
    <section className="section page">
      <h1>{t('events')}</h1>
      <div className="grid cards-grid">{eventos.map((evento) => <CardEvento key={evento.id} evento={evento} />)}</div>
    </section>
  );
}

export default EventsPage;
