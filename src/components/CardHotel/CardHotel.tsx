import { FaStar } from 'react-icons/fa';
import { Hotel } from '../../types';

function CardHotel({ hotel }: { hotel: Hotel }) {
  return (
    <article className="card">
      <img src={hotel.imagen} alt={hotel.nombre} />
      <div className="card-body">
        <h3>{hotel.nombre}</h3>
        <div className="stars">{Array.from({ length: hotel.estrellas }, (_, index) => <FaStar key={index} />)}</div>
        <p>{hotel.ubicacion} - {hotel.precio}</p>
        <div className="tag-list">{hotel.servicios.map((item) => <span key={item}>{item}</span>)}</div>
      </div>
    </article>
  );
}

export default CardHotel;
