import { FormEvent, useState } from 'react';
import Button from '../components/Button/Button';
import { useLanguage } from '../contexts/LanguageContext/LanguageContext';
import { ContactForm } from '../types';
import { validateContact } from '../utils/validators';

const initialForm: ContactForm = { nombre: '', correo: '', asunto: '', mensaje: '' };

function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [message, setMessage] = useState('');
  const update = (field: keyof ContactForm, value: string) => setForm((current) => ({ ...current, [field]: value }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateContact(form);
    if (validation) {
      setMessage(t(validation));
      return;
    }
    setMessage(t('formOk'));
    setForm(initialForm);
  };

  return (
    <section className="section page narrow">
      <h1>{t('contact')}</h1>
      <form className="form" onSubmit={submit}>
        {message && <p className={message === t('formOk') ? 'form-ok' : 'form-error'}>{message}</p>}
        <label>{t('name')}<input value={form.nombre} onChange={(event) => update('nombre', event.target.value)} /></label>
        <label>{t('email')}<input type="email" value={form.correo} onChange={(event) => update('correo', event.target.value)} /></label>
        <label>{t('subject')}<input value={form.asunto} onChange={(event) => update('asunto', event.target.value)} /></label>
        <label>{t('message')}<textarea value={form.mensaje} onChange={(event) => update('mensaje', event.target.value)} /></label>
        <Button type="submit">{t('send')}</Button>
      </form>
    </section>
  );
}

export default ContactPage;
