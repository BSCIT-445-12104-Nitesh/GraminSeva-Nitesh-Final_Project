import React, { useEffect, useState } from 'react';
import { Thermometer, Droplet, CloudRain, Wind } from 'lucide-react';
import { WeatherData, getWeatherData } from '../services/weatherService';

interface WeatherCardProps {
  latitude: number;
  longitude: number;
}

export function WeatherCard({ latitude, longitude }: WeatherCardProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const data = await getWeatherData(latitude, longitude);
        setWeather(data);
      } catch (err) {
        setError('Failed to fetch weather data');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
    // Refresh weather data every 30 minutes
    const interval = setInterval(fetchWeather, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, [latitude, longitude]);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-6 bg-white rounded-lg shadow-sm">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading weather data...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-white rounded-lg shadow-sm">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white rounded-lg shadow-sm">
      <div className="flex items-center space-x-4">
        <div className="p-3 bg-blue-50 rounded-full">
          <Thermometer className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <p className="text-sm text-gray-500">Temperature</p>
          <p className="text-xl font-semibold">{weather?.temperature}°C</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <div className="p-3 bg-blue-50 rounded-full">
          <Droplet className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <p className="text-sm text-gray-500">Humidity</p>
          <p className="text-xl font-semibold">{weather?.humidity}%</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <div className="p-3 bg-blue-50 rounded-full">
          <CloudRain className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <p className="text-sm text-gray-500">Rainfall</p>
          <p className="text-xl font-semibold">{weather?.precipitation}mm</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <div className="p-3 bg-blue-50 rounded-full">
          <Wind className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <p className="text-sm text-gray-500">Wind Speed</p>
          <p className="text-xl font-semibold">{weather?.windSpeed} km/h</p>
        </div>
      </div>
    </div>
  );
}
