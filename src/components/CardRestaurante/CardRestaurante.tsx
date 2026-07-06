import { Restaurante } from '../../types';

function CardRestaurante({ restaurante }: { restaurante: Restaurante }) {
  return (
    <article className="card">
      <img src={restaurante.imagen} alt={restaurante.nombre} />
      <div className="card-body">
        <span className="pill">{restaurante.especialidad}</span>
        <h3>{restaurante.nombre}</h3>
        <p>{restaurante.descripcion}</p>
        <strong>{restaurante.ubicacion}</strong>
      </div>
    </article>
  );
}

export default CardRestaurante;
