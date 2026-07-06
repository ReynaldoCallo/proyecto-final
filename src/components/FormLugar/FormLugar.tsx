import { FormEvent, useState } from 'react';
import { LugarForm } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext/LanguageContext';
import { validateLugar } from '../../utils/validators';
import Button from '../Button/Button';

const emptyForm: LugarForm = {
  nombre: '',
  categoria: '',
  descripcion: '',
  imagen: '',
  ubicacion: '',
  precio: '',
  horario: '',
};

function FormLugar({ initialValue, onSubmit }: { initialValue?: LugarForm; onSubmit: (payload: LugarForm) => void }) {
  const { t } = useLanguage();
  const [form, setForm] = useState<LugarForm>(initialValue ?? emptyForm);
  const [error, setError] = useState('');

  const update = (field: keyof LugarForm, value: string) => setForm((current) => ({ ...current, [field]: value }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateLugar(form);
    if (validation) {
      setError(t(validation));
      return;
    }
    setError('');
    onSubmit(form);
    setForm(emptyForm);
  };

  return (
    <form className="form" onSubmit={submit}>
      {error && <p className="form-error">{error}</p>}
      {(['nombre', 'categoria', 'descripcion', 'imagen', 'ubicacion', 'precio', 'horario'] as Array<keyof LugarForm>).map((field) => (
        <label key={field}>
          {t(field === 'nombre' ? 'name' : field === 'categoria' ? 'category' : field === 'descripcion' ? 'description' : field === 'imagen' ? 'image' : field === 'ubicacion' ? 'location' : field === 'precio' ? 'price' : 'schedule')}
          {field === 'descripcion' ? (
            <textarea value={form[field]} onChange={(event) => update(field, event.target.value)} />
          ) : (
            <input value={form[field]} onChange={(event) => update(field, event.target.value)} />
          )}
        </label>
      ))}
      <Button type="submit">{t('save')}</Button>
    </form>
  );
}

export default FormLugar;
