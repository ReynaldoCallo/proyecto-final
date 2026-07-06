import { Link, useParams } from 'react-router-dom';
import Button from '../components/Button/Button';
import TouristMap from '../components/TouristMap/TouristMap';
import { useLanguage } from '../contexts/LanguageContext/LanguageContext';
import { lugares } from '../data/tourismData';

function LugarDetailPage() {
  const { id } = useParams();
  const { t } = useLanguage();
  const lugar = lugares.find((item) => item.id === Number(id)) ?? lugares[0];

  return (
    <section className="section page detail">
      <img className="detail-image" src={lugar.imagen} alt={lugar.nombre} />
      <div className="detail-content">
        <span className="pill">{lugar.categoria}</span>
        <h1>{lugar.nombre}</h1>
        <p>{lugar.descripcion}</p>
        <div className="detail-list">
          <span>{t('location')}: {lugar.ubicacion}</span>
          <span>{t('price')}: {lugar.precio}</span>
          <span>{t('schedule')}: {lugar.horario}</span>
        </div>
        <Link to="/contacto"><Button>{t('contact')}</Button></Link>
      </div>
      <TouristMap />
    </section>
  );
}

export default LugarDetailPage;
