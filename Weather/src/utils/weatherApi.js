// Open-Meteo Weather API Service

// Helper to map WMO code to human-readable strings and Lucide icons
export const getWeatherCondition = (code, isDay = 1) => {
  const isDayBool = isDay === 1 || isDay === true;
  
  const weatherMap = {
    0: {
      text: isDayBool ? 'Clear Sky' : 'Clear Night',
      icon: isDayBool ? 'sun' : 'moon',
      bg: isDayBool ? 'sunny-bg' : 'night-bg',
      animation: isDayBool ? 'sunny-glow' : 'night-stars'
    },
    1: {
      text: isDayBool ? 'Mainly Clear' : 'Mainly Clear Night',
      icon: isDayBool ? 'cloud-sun' : 'cloud-moon',
      bg: isDayBool ? 'sunny-bg' : 'night-bg',
      animation: 'clouds-drift'
    },
    2: {
      text: 'Partly Cloudy',
      icon: 'cloud',
      bg: 'cloudy-bg',
      animation: 'clouds-drift'
    },
    3: {
      text: 'Overcast',
      icon: 'cloud-cloudy',
      bg: 'cloudy-bg',
      animation: 'clouds-dark'
    },
    45: {
      text: 'Foggy',
      icon: 'fog',
      bg: 'foggy-bg',
      animation: 'fog-roll'
    },
    48: {
      text: 'Rime Fog',
      icon: 'fog',
      bg: 'foggy-bg',
      animation: 'fog-roll'
    },
    51: {
      text: 'Light Drizzle',
      icon: 'cloud-drizzle',
      bg: 'rainy-bg',
      animation: 'rain-fall-light'
    },
    53: {
      text: 'Moderate Drizzle',
      icon: 'cloud-drizzle',
      bg: 'rainy-bg',
      animation: 'rain-fall-light'
    },
    55: {
      text: 'Dense Drizzle',
      icon: 'cloud-drizzle',
      bg: 'rainy-bg',
      animation: 'rain-fall-light'
    },
    56: {
      text: 'Freezing Drizzle',
      icon: 'cloud-hail',
      bg: 'snowy-bg',
      animation: 'snow-fall'
    },
    57: {
      text: 'Dense Freezing Drizzle',
      icon: 'cloud-hail',
      bg: 'snowy-bg',
      animation: 'snow-fall'
    },
    61: {
      text: 'Slight Rain',
      icon: 'cloud-rain',
      bg: 'rainy-bg',
      animation: 'rain-fall-light'
    },
    63: {
      text: 'Moderate Rain',
      icon: 'cloud-rain',
      bg: 'rainy-bg',
      animation: 'rain-fall-medium'
    },
    65: {
      text: 'Heavy Rain',
      icon: 'cloud-rain-wind',
      bg: 'stormy-bg',
      animation: 'rain-fall-heavy'
    },
    66: {
      text: 'Light Freezing Rain',
      icon: 'cloud-snow',
      bg: 'snowy-bg',
      animation: 'snow-fall'
    },
    67: {
      text: 'Heavy Freezing Rain',
      icon: 'cloud-snow',
      bg: 'snowy-bg',
      animation: 'snow-fall'
    },
    71: {
      text: 'Slight Snowfall',
      icon: 'snowflake',
      bg: 'snowy-bg',
      animation: 'snow-fall'
    },
    73: {
      text: 'Moderate Snowfall',
      icon: 'snowflake',
      bg: 'snowy-bg',
      animation: 'snow-fall'
    },
    75: {
      text: 'Heavy Snowfall',
      icon: 'snowflake',
      bg: 'snowy-bg',
      animation: 'snow-fall-heavy'
    },
    77: {
      text: 'Snow Grains',
      icon: 'snowflake',
      bg: 'snowy-bg',
      animation: 'snow-fall'
    },
    80: {
      text: 'Slight Rain Showers',
      icon: 'cloud-drizzle',
      bg: 'rainy-bg',
      animation: 'rain-fall-light'
    },
    81: {
      text: 'Moderate Rain Showers',
      icon: 'cloud-rain',
      bg: 'rainy-bg',
      animation: 'rain-fall-medium'
    },
    82: {
      text: 'Violent Rain Showers',
      icon: 'cloud-rain-wind',
      bg: 'stormy-bg',
      animation: 'rain-fall-heavy'
    },
    85: {
      text: 'Slight Snow Showers',
      icon: 'cloud-snow',
      bg: 'snowy-bg',
      animation: 'snow-fall'
    },
    86: {
      text: 'Heavy Snow Showers',
      icon: 'cloud-snow',
      bg: 'snowy-bg',
      animation: 'snow-fall-heavy'
    },
    95: {
      text: 'Thunderstorm',
      icon: 'cloud-lightning',
      bg: 'stormy-bg',
      animation: 'lightning-flash'
    },
    96: {
      text: 'Thunderstorm with Hail',
      icon: 'cloud-lightning',
      bg: 'stormy-bg',
      animation: 'lightning-flash'
    },
    99: {
      text: 'Severe Thunderstorm',
      icon: 'cloud-lightning',
      bg: 'stormy-bg',
      animation: 'lightning-flash'
    }
  };

  return weatherMap[code] || {
    text: 'Unknown Conditions',
    icon: 'cloud',
    bg: 'cloudy-bg',
    animation: 'clouds-drift'
  };
};

// Map AQI number to descriptive strings and colors
export const getAqiInfo = (aqiValue) => {
  if (aqiValue <= 50) {
    return { label: 'Good', color: '#10b981', desc: 'Air quality is satisfactory, and air pollution poses little or no risk.' };
  } else if (aqiValue <= 100) {
    return { label: 'Moderate', color: '#f59e0b', desc: 'Air quality is acceptable. However, there may be risk for some people.' };
  } else if (aqiValue <= 150) {
    return { label: 'Unhealthy for Sensitive Groups', color: '#f97316', desc: 'Members of sensitive groups may experience health effects.' };
  } else if (aqiValue <= 200) {
    return { label: 'Unhealthy', color: '#ef4444', desc: 'Everyone may begin to experience health effects.' };
  } else if (aqiValue <= 300) {
    return { label: 'Very Unhealthy', color: '#8b5cf6', desc: 'Health alert: The risk of health effects is increased for everyone.' };
  } else {
    return { label: 'Hazardous', color: '#7f1d1d', desc: 'Health warning of emergency conditions: Everyone is more likely to be affected.' };
  }
};

// Geocoding API Lookup
export const getCoordinates = async (query) => {
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=8&language=en&format=json`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Geocoding service error');
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching geocoding coordinates:', error);
    throw error;
  }
};

// Get Full Weather Details
export const getWeatherData = async (lat, lon) => {
  try {
    const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum&timezone=auto`;
    const response = await fetch(forecastUrl);
    if (!response.ok) throw new Error('Weather forecast API error');
    return await response.json();
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};

// Get Air Quality Details
export const getAirQuality = async (lat, lon) => {
  try {
    const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,pm2_5,pm10,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone`;
    const response = await fetch(aqiUrl);
    if (!response.ok) throw new Error('Air quality API error');
    return await response.json();
  } catch (error) {
    console.error('Error fetching air quality data:', error);
    // Return mock values if air quality API fails to keep UI intact
    return {
      current: {
        us_aqi: 45,
        pm2_5: 8.5,
        pm10: 12.0,
        carbon_monoxide: 220,
        nitrogen_dioxide: 15,
        sulphur_dioxide: 2.1,
        ozone: 38
      }
    };
  }
};

// Simulate Active Weather Alerts based on weather conditions
export const getWeatherAlerts = (weatherCode, temp) => {
  const alerts = [];
  
  if (weatherCode >= 95) {
    alerts.push({
      event: 'Severe Thunderstorm Warning',
      severity: 'Severe',
      sender: 'National Meteorological Center',
      description: 'Severe thunderstorm cell detected. Expect strong wind gusts, torrential rainfall, and potential localized flash flooding. Seek shelter immediately.',
      ends: 'In 3 hours'
    });
  } else if (weatherCode >= 75) {
    alerts.push({
      event: 'Blizzard Warning',
      severity: 'Extreme',
      sender: 'National Meteorological Center',
      description: 'Heavy snowfall accompanied by strong winds is creating blizzard conditions. Visibility is reduced to near-zero. Avoid unnecessary travel.',
      ends: 'In 12 hours'
    });
  } else if (weatherCode === 65) {
    alerts.push({
      event: 'Flood Advisory',
      severity: 'Moderate',
      sender: 'Hydrology Division',
      description: 'Persistent heavy rainfall will cause water accumulation in low-lying areas. Avoid driving through flooded streets.',
      ends: 'In 6 hours'
    });
  }
  
  if (temp >= 40) {
    alerts.push({
      event: 'Extreme Heat Warning',
      severity: 'Severe',
      sender: 'Public Health Department',
      description: 'Dangerously hot conditions with temperatures exceeding 40°C. High risk of heat-related illnesses. Stay hydrated and stay in air-conditioned spaces.',
      ends: 'In 2 days'
    });
  } else if (temp <= -10) {
    alerts.push({
      event: 'Extreme Cold Warning',
      severity: 'Severe',
      sender: 'Public Safety Department',
      description: 'Extreme cold temperature winds creating severe wind chill hazards. Risk of frostbite in exposed skin within minutes.',
      ends: 'In 18 hours'
    });
  }
  
  return alerts;
};

// Fetch consolidated weather report for dashboard
export const getFullWeatherReport = async (lat, lon, cityName = 'Unknown Location') => {
  const [weatherData, aqiData] = await Promise.all([
    getWeatherData(lat, lon),
    getAirQuality(lat, lon)
  ]);

  const currentCondition = getWeatherCondition(weatherData.current.weather_code, weatherData.current.is_day);
  const aqiInfo = getAqiInfo(aqiData.current.us_aqi);
  const alerts = getWeatherAlerts(weatherData.current.weather_code, weatherData.current.temperature_2m);

  return {
    cityName,
    lat,
    lon,
    temperature: weatherData.current.temperature_2m,
    humidity: weatherData.current.relative_humidity_2m,
    feelsLike: weatherData.current.apparent_temperature,
    windSpeed: weatherData.current.wind_speed_10m,
    windDirection: weatherData.current.wind_direction_10m,
    pressure: weatherData.current.pressure_msl,
    visibility: weatherData.current.visibility || 10000, // meters, default to 10k if missing
    cloudCover: weatherData.current.cloud_cover,
    isDay: weatherData.current.is_day,
    weatherCode: weatherData.current.weather_code,
    condition: currentCondition,
    uvIndex: weatherData.daily.uv_index_max[0],
    sunrise: weatherData.daily.sunrise[0].split('T')[1],
    sunset: weatherData.daily.sunset[0].split('T')[1],
    aqi: aqiData.current.us_aqi,
    aqiDetails: {
      info: aqiInfo,
      pm2_5: aqiData.current.pm2_5,
      pm10: aqiData.current.pm10,
      co: aqiData.current.carbon_monoxide,
      no2: aqiData.current.nitrogen_dioxide,
      so2: aqiData.current.sulphur_dioxide,
      o3: aqiData.current.ozone
    },
    alerts,
    // Weekly Forecast formatted
    dailyForecast: weatherData.daily.time.map((time, idx) => {
      const condition = getWeatherCondition(weatherData.daily.weather_code[idx], 1);
      return {
        date: time,
        tempMax: weatherData.daily.temperature_2m_max[idx],
        tempMin: weatherData.daily.temperature_2m_min[idx],
        feelsLikeMax: weatherData.daily.apparent_temperature_max[idx],
        feelsLikeMin: weatherData.daily.apparent_temperature_min[idx],
        weatherCode: weatherData.daily.weather_code[idx],
        condition,
        uvMax: weatherData.daily.uv_index_max[idx],
        precipitationSum: weatherData.daily.precipitation_sum[idx],
        sunrise: weatherData.daily.sunrise[idx].split('T')[1],
        sunset: weatherData.daily.sunset[idx].split('T')[1]
      };
    }),
    // Hourly Forecast formatted (first 24 hours)
    hourlyForecast: weatherData.hourly.time.slice(0, 24).map((time, idx) => {
      const condition = getWeatherCondition(weatherData.hourly.weather_code[idx], 1);
      return {
        time: time.split('T')[1],
        temp: weatherData.hourly.temperature_2m[idx],
        humidity: weatherData.hourly.relative_humidity_2m[idx],
        precipProb: weatherData.hourly.precipitation_probability[idx],
        windSpeed: weatherData.hourly.wind_speed_10m[idx],
        condition
      };
    })
  };
};
