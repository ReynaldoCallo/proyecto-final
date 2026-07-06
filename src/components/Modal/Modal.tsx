import { ReactNode } from 'react';
import { FaTimes } from 'react-icons/fa';

function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <section className="modal">
        <button className="icon-button modal-close" type="button" aria-label="Cerrar" onClick={onClose}>
          <FaTimes />
        </button>
        <h2>{title}</h2>
        {children}
      </section>
    </div>
  );
}

export default Modal;
