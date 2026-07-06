import { useState } from 'react';
import Button from '../components/Button/Button';
import FormLugar from '../components/FormLugar/FormLugar';
import Modal from '../components/Modal/Modal';
import { useLanguage } from '../contexts/LanguageContext/LanguageContext';
import { lugares as initialPlaces } from '../data/tourismData';
import { lugaresService } from '../services/api';
import { Lugar, LugarForm } from '../types';

function toForm(lugar: Lugar): LugarForm {
  return {
    nombre: lugar.nombre,
    categoria: lugar.categoria,
    descripcion: lugar.descripcion,
    imagen: lugar.imagen,
    ubicacion: lugar.ubicacion,
    precio: lugar.precio,
    horario: lugar.horario,
  };
}

function AdminPage() {
  const { t } = useLanguage();
  const [places, setPlaces] = useState<Lugar[]>(initialPlaces);
  const [editing, setEditing] = useState<Lugar | null>(null);
  const [notice, setNotice] = useState('');

  const create = async (payload: LugarForm) => {
    try {
      await lugaresService.create(payload);
    } catch {
      setNotice('REST backend no disponible: cambio aplicado localmente.');
    }
    setPlaces((current) => [{ ...payload, id: Date.now(), lat: -19.58, lng: -65.75 }, ...current]);
  };

  const update = async (payload: LugarForm) => {
    if (!editing) {
      return;
    }
    try {
      await lugaresService.update(editing.id, payload);
    } catch {
      setNotice('REST backend no disponible: cambio aplicado localmente.');
    }
    setPlaces((current) => current.map((item) => (item.id === editing.id ? { ...item, ...payload } : item)));
    setEditing(null);
  };

  const remove = async (id: number) => {
    try {
      await lugaresService.remove(id);
    } catch {
      setNotice('REST backend no disponible: cambio aplicado localmente.');
    }
    setPlaces((current) => current.filter((item) => item.id !== id));
  };

  return (
    <section className="section page">
      <div className="section-header">
        <div>
          <h1>{t('admin')}</h1>
          <p>{t('adminIntro')}</p>
        </div>
      </div>
      {notice && <p className="notice">{notice}</p>}
      <div className="admin-layout">
        <FormLugar onSubmit={create} />
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>{t('name')}</th><th>{t('category')}</th><th>{t('location')}</th><th>CRUD</th></tr>
            </thead>
            <tbody>
              {places.map((place) => (
                <tr key={place.id}>
                  <td>{place.nombre}</td>
                  <td>{place.categoria}</td>
                  <td>{place.ubicacion}</td>
                  <td className="row-actions">
                    <Button variant="secondary" onClick={() => setEditing(place)}>{t('editPlace')}</Button>
                    <Button variant="danger" onClick={() => void remove(place.id)}>{t('delete')}</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {editing && (
        <Modal title={t('editPlace')} onClose={() => setEditing(null)}>
          <FormLugar initialValue={toForm(editing)} onSubmit={update} />
        </Modal>
      )}
    </section>
  );
}

export default AdminPage;
