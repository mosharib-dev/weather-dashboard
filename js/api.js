const API = {

  async geocodeCity(cityName) {
    const url =
      `https://nominatim.openstreetmap.org/search` +
      `?q=${encodeURIComponent(cityName)}&format=json&limit=1`;

    const res = await fetch(url, { headers: { 'Accept-Language': 'en' } });
    const data = await res.json();

    if (!data.length) {
      throw new Error(`City "${cityName}" not found. Try a different spelling.`);
    }

    return {
      lat:  parseFloat(data[0].lat),
      lon:  parseFloat(data[0].lon),
      name: data[0].display_name.split(',').slice(0, 2).join(', '),
    };
  },

  async reverseGeocode(lat, lon) {
    const url =
      `https://nominatim.openstreetmap.org/reverse` +
      `?lat=${lat}&lon=${lon}&format=json`;

    const res  = await fetch(url);
    const data = await res.json();

    const parts = [
      data.address?.city    ||
      data.address?.town    ||
      data.address?.village ||
      data.address?.county,
      data.address?.country,
    ].filter(Boolean);

    return parts.join(', ') || `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
  },

  async fetchWeather(lat, lon) {
    const params = new URLSearchParams({
      latitude:  lat,
      longitude: lon,
      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'apparent_temperature',
        'precipitation',
        'weather_code',
        'cloud_cover',
        'wind_speed_10m',
        'wind_direction_10m',
        'pressure_msl',
        'visibility',
        'dew_point_2m',
        'uv_index',
      ].join(','),
      hourly: [
        'temperature_2m',
        'weather_code',
        'precipitation_probability',
      ].join(','),
      daily: [
        'weather_code',
        'temperature_2m_max',
        'temperature_2m_min',
        'precipitation_sum',
        'uv_index_max',
        'sunrise',
        'sunset',
        'precipitation_probability_max',
      ].join(','),
      timezone:      'auto',
      forecast_days: 7,
    });

    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if (!res.ok) throw new Error('Weather API request failed. Try again.');
    return res.json();
  },
};
