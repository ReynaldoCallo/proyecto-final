export type ThemeName = 'blue' | 'dark' | 'green';
export type Language = 'es' | 'en';
export type FontSize = 'small' | 'medium' | 'normal' | 'large' | 'xlarge';

export interface Lugar {
  id: number;
  nombre: string;
  categoria: string;
  descripcion: string;
  imagen: string;
  ubicacion: string;
  precio: string;
  horario: string;
  lat: number;
  lng: number;
  destacado?: boolean;
}

export interface Hotel {
  id: number;
  nombre: string;
  estrellas: number;
  ubicacion: string;
  precio: string;
  imagen: string;
  servicios: string[];
}

export interface Restaurante {
  id: number;
  nombre: string;
  especialidad: string;
  ubicacion: string;
  imagen: string;
  descripcion: string;
}

export interface Evento {
  id: number;
  nombre: string;
  fecha: string;
  ubicacion: string;
  imagen: string;
  descripcion: string;
}

export interface ContactForm {
  nombre: string;
  correo: string;
  asunto: string;
  mensaje: string;
}

export interface LugarForm {
  nombre: string;
  categoria: string;
  descripcion: string;
  imagen: string;
  ubicacion: string;
  precio: string;
  horario: string;
}

export interface WeatherInfo {
  city: string;
  temperature: number;
  humidity: number;
  wind: number;
  description: string;
  icon: string;
}
