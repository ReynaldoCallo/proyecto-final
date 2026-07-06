import axios from 'axios';
import { WeatherInfo } from '../types';

interface OpenWeatherResponse {
  name: string;
  main: { temp: number; humidity: number };
  wind: { speed: number };
  weather: Array<{ description: string; icon: string }>;
}

export async function getWeather(city = 'Potosi,BO'): Promise<WeatherInfo> {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (!apiKey) {
    throw new Error('OPENWEATHER_KEY_MISSING');
  }

  const response = await axios.get<OpenWeatherResponse>('https://api.openweathermap.org/data/2.5/weather', {
    params: {
      q: city,
      appid: apiKey,
      units: 'metric',
      lang: 'es',
    },
  });

  const current = response.data.weather[0];
  return {
    city: response.data.name,
    temperature: Math.round(response.data.main.temp),
    humidity: response.data.main.humidity,
    wind: response.data.wind.speed,
    description: current?.description ?? '',
    icon: current ? `https://openweathermap.org/img/wn/${current.icon}@2x.png` : '',
  };
}
