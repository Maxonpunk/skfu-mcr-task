import type { OpenMeteoResponse, WeatherView } from './shared/lib/components/types.js';

const LAT = 45.04;
const LON = 41.97;
const CITY_NAME = 'Ставрополь';

const WEATHER_CODES: Record<number, string> = {
  0: 'Ясно', 1: 'В основном ясно', 2: 'Переменная облачность', 3: 'Пасмурно',
  45: 'Туман', 48: 'Изморозь',
  51: 'Слабая морось', 53: 'Морось', 55: 'Сильная морось',
  56: 'Слабая ледяная морось', 57: 'Ледяная морось',
  61: 'Небольшой дождь', 63: 'Дождь', 65: 'Сильный дождь',
  66: 'Слабый ледяной дождь', 67: 'Ледяной дождь',
  71: 'Небольшой снег', 73: 'Снег', 75: 'Сильный снег', 77: 'Снежные зёрна',
  80: 'Небольшие ливни', 81: 'Ливни', 82: 'Сильные ливни',
  85: 'Небольшой снегопад', 86: 'Сильный снегопад',
  95: 'Гроза', 96: 'Гроза с градом', 99: 'Гроза с сильным градом',
};

async function fetchWeather(): Promise<WeatherView> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,weather_code`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Ошибка API: ${res.status}`);

  const data: OpenMeteoResponse = await res.json();

  return {
    temperature: Math.round(data.current.temperature_2m),
    temperatureUnit: data.current_units.temperature_2m,
    windSpeed: Math.round(data.current.wind_speed_10m),
    windUnit: data.current_units.wind_speed_10m,
    humidity: data.current.relative_humidity_2m,
    humidityUnit: data.current_units.relative_humidity_2m,
    condition: WEATHER_CODES[data.current.weather_code] ?? 'Неизвестно',
    city: CITY_NAME,
  };
}

export async function App(): Promise<string> {
  try {
    const weather = await fetchWeather();

    return `
      <div class="weather-card">
        <div class="city">${weather.city}</div>
        <div class="temp">${weather.temperature}<span>${weather.temperatureUnit}</span></div>
        <div class="condition">${weather.condition}</div>
        <div class="details">
          <div>
            <div class="detail-label">Ветер</div>
            <div class="detail-value">${weather.windSpeed} ${weather.windUnit}</div>
          </div>
          <div>
            <div class="detail-label">Влажность</div>
            <div class="detail-value">${weather.humidity}${weather.humidityUnit}</div>
          </div>
        </div>
        <div style="font-size: 0.7rem; margin-top: 24px; opacity: 0.5;">Weather data by Open-Meteo.com</div>
      </div>
    `;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Неизвестная ошибка';
    return `<div class="error">Не удалось загрузить погоду: ${message}</div>`;
  }
}