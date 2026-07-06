import { Evento, Hotel, Lugar, Restaurante } from '../types';
import { images } from '../assets/images';

export const lugares: Lugar[] = [
  {
    id: 1,
    nombre: 'Cerro Rico',
    categoria: 'Patrimonio',
    descripcion: 'Simbolo historico de Potosi y eje de la mineria colonial, con recorridos culturales y vistas de la ciudad.',
    imagen: images.cerroRico,
    ubicacion: 'Potosi',
    precio: 'Bs 30',
    horario: '08:00 - 17:00',
    lat: -19.6058,
    lng: -65.7556,
    destacado: true,
  },
  {
    id: 2,
    nombre: 'Casa Nacional de la Moneda',
    categoria: 'Museo',
    descripcion: 'Complejo museistico monumental que conserva maquinaria, arte sacro, numismatica e historia virreinal.',
    imagen: images.casaMoneda,
    ubicacion: 'Centro historico de Potosi',
    precio: 'Bs 40',
    horario: '09:00 - 18:00',
    lat: -19.5894,
    lng: -65.7531,
    destacado: true,
  },
  {
    id: 3,
    nombre: 'Salar de Uyuni',
    categoria: 'Naturaleza',
    descripcion: 'El desierto de sal mas grande del mundo, famoso por sus reflejos, islas de cactus y cielos inmensos.',
    imagen: images.uyuni,
    ubicacion: 'Uyuni',
    precio: 'Desde Bs 250',
    horario: 'Todo el dia',
    lat: -20.1338,
    lng: -67.4891,
    destacado: true,
  },
  {
    id: 4,
    nombre: 'Laguna Colorada',
    categoria: 'Reserva natural',
    descripcion: 'Laguna altoandina de tonos rojizos, habitat de flamencos y paisajes volcanicos de gran belleza.',
    imagen: images.laguna,
    ubicacion: 'Reserva Eduardo Avaroa',
    precio: 'Bs 150',
    horario: '06:00 - 18:00',
    lat: -22.2087,
    lng: -67.7708,
    destacado: true,
  },
  {
    id: 5,
    nombre: 'Toro Toro',
    categoria: 'Aventura',
    descripcion: 'Destino de canones, cavernas, huellas de dinosaurios y caminatas geologicas excepcionales.',
    imagen: images.torotoro,
    ubicacion: 'Norte de Potosi',
    precio: 'Bs 100',
    horario: '07:00 - 17:00',
    lat: -18.1333,
    lng: -65.7667,
  },
  {
    id: 6,
    nombre: 'Betanzos',
    categoria: 'Cultura',
    descripcion: 'Municipio con identidad agricola, festividades tradicionales y rutas hacia comunidades patrimoniales.',
    imagen: images.betanzos,
    ubicacion: 'Betanzos',
    precio: 'Gratis',
    horario: 'Todo el dia',
    lat: -19.5522,
    lng: -65.4539,
  },
];

export const hoteles: Hotel[] = [
  { id: 1, nombre: 'Hotel Museo Cayara', estrellas: 5, ubicacion: 'Potosi', precio: 'Bs 650', imagen: images.hotelCayara, servicios: ['WiFi', 'Restaurante', 'Tours'] },
  { id: 2, nombre: 'Hostal Colonial Potosi', estrellas: 4, ubicacion: 'Centro historico', precio: 'Bs 280', imagen: images.hostalColonial, servicios: ['Desayuno', 'Calefaccion', 'Recepcion 24h'] },
  { id: 3, nombre: 'Lodge Salar Andino', estrellas: 4, ubicacion: 'Uyuni', precio: 'Bs 520', imagen: images.lodgeSalar, servicios: ['Traslados', 'Vista panoramica', 'Guias'] },
];

export const restaurantes: Restaurante[] = [
  { id: 1, nombre: 'Sabores del Cerro', especialidad: 'Comida potosina', ubicacion: 'Potosi', imagen: images.saboresCerro, descripcion: 'Platos regionales con productos locales y ambiente colonial.' },
  { id: 2, nombre: 'Uyuni Fusion', especialidad: 'Cocina andina contemporanea', ubicacion: 'Uyuni', imagen: images.uyuniFusion, descripcion: 'Menu de altura para viajeros rumbo al salar.' },
  { id: 3, nombre: 'La Casona Minera', especialidad: 'Tradicional', ubicacion: 'Centro historico', imagen: images.laCasonaMinera, descripcion: 'Kalapurka, ajies y reposteria regional.' },
];

export const eventos: Evento[] = [
  { id: 1, nombre: 'Entrada de Chutillos', fecha: '2026-08-29', ubicacion: 'Potosi', imagen: images.entradaChutillos, descripcion: 'Fiesta patrimonial con danzas, musica y devocion popular.' },
  { id: 2, nombre: 'Festival del Salar', fecha: '2026-09-15', ubicacion: 'Uyuni', imagen: images.festivalSalar, descripcion: 'Encuentro cultural y turistico en torno al paisaje salino.' },
  { id: 3, nombre: 'Feria Gastronomica Potosina', fecha: '2026-10-12', ubicacion: 'Potosi', imagen: images.feriaGastronomica, descripcion: 'Muestra de sabores locales, productores y cocina tradicional.' },
];
