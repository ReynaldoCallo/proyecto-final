import { Link } from 'react-router-dom';
import { FaClock, FaMapMarkerAlt, FaTag } from 'react-icons/fa';
import { Lugar } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext/LanguageContext';
import Button from '../Button/Button';

function CardLugar({ lugar }: { lugar: Lugar }) {
  const { t } = useLanguage();
  return (
    <article className="card">
      <img src={lugar.imagen} alt={lugar.nombre} />
      <div className="card-body">
        <span className="pill"><FaTag /> {lugar.categoria}</span>
        <h3>{lugar.nombre}</h3>
        <p>{lugar.descripcion}</p>
        <div className="meta"><FaMapMarkerAlt /> {lugar.ubicacion}</div>
        <div className="meta"><FaClock /> {lugar.horario}</div>
        <Link to={`/lugares/${lugar.id}`}>
          <Button>{t('viewMore')}</Button>
        </Link>
      </div>
    </article>
  );
}

export default CardLugar;
