import { useEffect, useState } from 'react';
import { WeatherInfo } from '../types';
import { getWeather } from '../services/weatherService';

export function useWeather(city?: string) {
  const [weather, setWeather] = useState<WeatherInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getWeather(city)
      .then((data) => {
        if (mounted) {
          setWeather(data);
          setError('');
        }
      })
      .catch((err: unknown) => {
        if (mounted) {
          setError(err instanceof Error ? err.message : 'WEATHER_ERROR');
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, [city]);

  return { weather, loading, error };
}
