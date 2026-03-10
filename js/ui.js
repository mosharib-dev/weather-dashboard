const UI = {

  setLoading(visible, statusText = 'Fetching weather data...') {
    const overlay = document.getElementById('loadingOverlay');
    const status  = document.getElementById('loadingStatus');
    status.textContent = statusText;
    overlay.classList.toggle('hidden', !visible);
  },

  showAlert(message, type = 'error', duration = 6000) {
    const el  = document.getElementById('alertBox');
    const icon = type === 'error' ? '⚠️' : 'ℹ️';
    el.className      = `alert alert-${type} show`;
    el.innerHTML      = `<span>${icon}</span> ${message}`;
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), duration);
  },

  setUnit(newUnit) {
    unit = newUnit;
    document.getElementById('btnC').classList.toggle('active', newUnit === 'C');
    document.getElementById('btnF').classList.toggle('active', newUnit === 'F');
    if (currentData) Render.dashboard(currentData);
  },

  fmtTemp(celsius) {
    if (unit === 'F') return `${Math.round(celsius * 9 / 5 + 32)}°F`;
    return `${Math.round(celsius)}°C`;
  },

  windDegToDir(deg) {
    const dirs = ['N','NNE','NE','ENE','E','ESE','SE','SSE',
                  'S','SSW','SW','WSW','W','WNW','NW','NNW'];
    return dirs[Math.round(deg / 22.5) % 16];
  },

  formatTime(isoStr) {
    return new Date(isoStr).toLocaleTimeString([], {
      hour:   '2-digit',
      minute: '2-digit',
    });
  },

  formatDay(dateStr, index) {
    if (index === 0) return 'Today';
    if (index === 1) return 'Tomorrow';
    return new Date(dateStr).toLocaleDateString([], { weekday: 'short' });
  },
};
