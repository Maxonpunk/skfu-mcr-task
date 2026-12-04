export interface OpenMeteoResponse {
    latitude: number;
    longitude: number;
    current_units: {
      temperature_2m: string;
      wind_speed_10m: string;
      relative_humidity_2m: string;
      weather_code: string;
    };
    current: {
      time: string;
      temperature_2m: number;
      wind_speed_10m: number;
      relative_humidity_2m: number;
      weather_code: number;
    };
  }
  
  export interface WeatherView {
    temperature: number;
    temperatureUnit: string;
    windSpeed: number;
    windUnit: string;
    humidity: number;
    humidityUnit: string;
    condition: string;
    city: string;
  }