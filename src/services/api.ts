import axios from 'axios';
import { Lugar, LugarForm } from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'https://api.turismo-potosi.local/api',
  timeout: 8000,
});

export const lugaresService = {
  list: () => api.get<Lugar[]>('/lugares'),
  create: (payload: LugarForm) => api.post<Lugar>('/lugares', payload),
  update: (id: number, payload: LugarForm) => api.put<Lugar>(`/lugares/${id}`, payload),
  remove: (id: number) => api.delete<void>(`/lugares/${id}`),
};

export default api;
