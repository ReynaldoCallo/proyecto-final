import { Evento } from '../../types';

function CardEvento({ evento }: { evento: Evento }) {
  return (
    <article className="card">
      <img src={evento.imagen} alt={evento.nombre} />
      <div className="card-body">
        <span className="pill">{new Date(evento.fecha).toLocaleDateString()}</span>
        <h3>{evento.nombre}</h3>
        <p>{evento.descripcion}</p>
        <strong>{evento.ubicacion}</strong>
      </div>
    </article>
  );
}

export default CardEvento;
