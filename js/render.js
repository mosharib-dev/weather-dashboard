const Render = {

  dashboard(d) {
    const { current: c, daily, hourly } = d;
    const { _location: loc, _lat: lat, _lon: lon } = d;

    Render.hero(c, lat, lon, loc);
    Render.stats(c, daily);
    Render.wind(c);
    Render.sunTimes(daily);
    Render.map(loc, lat, lon);
    Render.hourly(hourly);
    Render.forecast(daily);

    document.getElementById('noDataState').style.display = 'none';
    document.getElementById('dashboard').style.display   = 'block';
  },

  hero(c, lat, lon, loc) {
    const { label, icon } = wmoInfo(c.weather_code);
    document.getElementById('heroLocation').textContent = loc;
    document.getElementById('heroCoords').textContent   = `${lat.toFixed(4)}°, ${lon.toFixed(4)}°`;
    document.getElementById('heroTemp').textContent     = UI.fmtTemp(c.temperature_2m);
    document.getElementById('heroIcon').textContent     = icon;
    document.getElementById('heroDesc').textContent     = label;
    document.getElementById('feelsLike').textContent    = UI.fmtTemp(c.apparent_temperature);
    document.getElementById('humidity').textContent     = `${c.relative_humidity_2m}%`;
    document.getElementById('windSpeed').textContent    = `${Math.round(c.wind_speed_10m)} km/h`;
    document.getElementById('visibility').textContent   =
      c.visibility ? `${(c.visibility / 1000).toFixed(1)} km` : 'N/A';
  },

  stats(c, daily) {
    document.getElementById('statHigh').textContent     = UI.fmtTemp(daily.temperature_2m_max[0]);
    document.getElementById('statLow').textContent      = UI.fmtTemp(daily.temperature_2m_min[0]);
    document.getElementById('statPrecip').textContent   = (c.precipitation || 0).toFixed(1);
    document.getElementById('statPressure').textContent = Math.round(c.pressure_msl || 1013);
    document.getElementById('statUV').textContent       = (c.uv_index || 0).toFixed(1);
    document.getElementById('statCloud').textContent    = c.cloud_cover;
    document.getElementById('cloudBar').style.width     = `${c.cloud_cover}%`;
    document.getElementById('statDew').textContent      = UI.fmtTemp(c.dew_point_2m || 0);
  },

  wind(c) {
    const deg = c.wind_direction_10m || 0;
    document.getElementById('windArrow').style.transform = `rotate(${deg}deg)`;
    document.getElementById('windSpeedBig').textContent  = `${Math.round(c.wind_speed_10m)} km/h`;
    document.getElementById('windDirLabel').textContent  = `${UI.windDegToDir(deg)} — ${deg}°`;
  },

  sunTimes(daily) {
    document.getElementById('sunrise').textContent = UI.formatTime(daily.sunrise[0]);
    document.getElementById('sunset').textContent  = UI.formatTime(daily.sunset[0]);
  },

  map(loc, lat, lon) {
    document.getElementById('mapLabel').textContent  = loc;
    document.getElementById('mapCoords').textContent = `${lat.toFixed(4)}°N, ${lon.toFixed(4)}°E`;
    document.getElementById('mapLink').href =
      `https://www.google.com/maps/@${lat},${lon},12z`;
  },

  hourly(hourly) {
    const now     = new Date();
    const curHour = now.getHours();
    const row     = document.getElementById('hourlyRow');
    row.innerHTML = '';

    let count = 0;
    for (let i = 0; i < hourly.time.length && count < 24; i++) {
      const hTime = new Date(hourly.time[i]);
      if (hTime < now && count === 0) continue;          // skip past hours

      const isNow =
        hTime.getHours() === curHour &&
        hTime.toDateString() === now.toDateString();

      const card = document.createElement('div');
      card.className = `hour-card${isNow ? ' now' : ''}`;
      card.innerHTML = `
        <div class="hour-time">
          ${isNow ? 'Now' : hTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
        <div class="hour-icon">${wmoInfo(hourly.weather_code[i]).icon}</div>
        <div class="hour-temp">${UI.fmtTemp(hourly.temperature_2m[i])}</div>
        <div class="hour-rain">💧${hourly.precipitation_probability[i] || 0}%</div>
      `;
      row.appendChild(card);
      count++;
    }
  },

  forecast(daily) {
    const row     = document.getElementById('forecastRow');
    row.innerHTML = '';

    daily.time.forEach((dateStr, i) => {
      const card = document.createElement('div');
      card.className = `forecast-day${i === 0 ? ' today' : ''}`;
      card.innerHTML = `
        <div class="fc-day">${UI.formatDay(dateStr, i)}</div>
        <div class="fc-icon">${wmoInfo(daily.weather_code[i]).icon}</div>
        <div class="fc-high">${UI.fmtTemp(daily.temperature_2m_max[i])}</div>
        <div class="fc-low">${UI.fmtTemp(daily.temperature_2m_min[i])}</div>
        <div class="fc-rain">💧${daily.precipitation_probability_max[i] || 0}%</div>
      `;
      row.appendChild(card);
    });
  },
};
