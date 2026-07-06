import { ContactForm, LugarForm } from '../types';

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function hasEmptyFields(payload: object) {
  return Object.values(payload).some((value) => String(value).trim().length === 0);
}

export function validateContact(payload: ContactForm) {
  if (hasEmptyFields(payload)) {
    return 'required';
  }
  if (!isEmail(payload.correo)) {
    return 'emailInvalid';
  }
  return '';
}

export function validateLugar(payload: LugarForm) {
  if (hasEmptyFields(payload)) {
    return 'required';
  }
  return '';
}
