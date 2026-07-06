import { useState } from 'react';
import { lugares } from '../../data/tourismData';

function ImageGallery() {
  const [active, setActive] = useState(0);
  const current = lugares[active];

  return (
    <section className="gallery-widget">
      <img className="gallery-main" src={current.imagen} alt={current.nombre} />
      <div className="gallery-strip">
        {lugares.map((lugar, index) => (
          <button key={lugar.id} type="button" className={index === active ? 'active' : ''} onClick={() => setActive(index)}>
            <img src={lugar.imagen} alt={lugar.nombre} />
          </button>
        ))}
      </div>
    </section>
  );
}

export default ImageGallery;
