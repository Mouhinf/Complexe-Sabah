import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Sun, Cloud, CloudRain, Wind, Thermometer, Droplets } from 'lucide-react';

interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  description: string;
}

const Weather: React.FC = () => {
  const { t } = useLanguage();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate weather API call
    const fetchWeather = async () => {
      try {
        // Mock weather data for Nouakchott
        setTimeout(() => {
          setWeather({
            temperature: 28,
            condition: 'sunny',
            humidity: 65,
            windSpeed: 12,
            description: 'Ensoleillé avec quelques nuages'
          });
          setLoading(false);
        }, 1000);
      } catch (error) {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny':
        return <Sun className="text-yellow-500" size={32} />;
      case 'cloudy':
        return <Cloud className="text-gray-500" size={32} />;
      case 'rainy':
        return <CloudRain className="text-blue-500" size={32} />;
      default:
        return <Sun className="text-yellow-500" size={32} />;
    }
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg">
        <h3 className="text-xl font-bold text-center text-gray-800 mb-4">
          {t('weather.title')}
        </h3>
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <span className="ml-3 text-gray-600">{t('weather.loading')}</span>
        </div>
      </div>
    );
  }

  if (!weather) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg">
      <h3 className="text-xl font-bold text-center text-gray-800 mb-6">
        {t('weather.title')}
      </h3>
      
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          {getWeatherIcon(weather.condition)}
          <div>
            <div className="text-3xl font-bold text-gray-800">
              {weather.temperature}°C
            </div>
            <div className="text-sm text-gray-600">
              {weather.description}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2 p-3 bg-white/50 rounded-lg">
          <Droplets className="text-blue-500" size={20} />
          <div>
            <div className="text-sm text-gray-600">Humidité</div>
            <div className="font-semibold text-gray-800">{weather.humidity}%</div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 p-3 bg-white/50 rounded-lg">
          <Wind className="text-green-500" size={20} />
          <div>
            <div className="text-sm text-gray-600">Vent</div>
            <div className="font-semibold text-gray-800">{weather.windSpeed} km/h</div>
          </div>
        </div>
      </div>

      <div className="mt-4 text-center">
        <div className="text-xs text-gray-500">
          Dernière mise à jour: {new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default Weather;