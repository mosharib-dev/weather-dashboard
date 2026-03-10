async function searchCity() {
  const input = document.getElementById('cityInput');
  const val   = input.value.trim();

  if (!val) {
    UI.showAlert('Please enter a city name.');
    return;
  }

  UI.setLoading(true, `Looking up "${val}"...`);

  try {
    const { lat, lon, name } = await API.geocodeCity(val);
    UI.setLoading(true, 'Fetching weather data...');

    const weather       = await API.fetchWeather(lat, lon);
    weather._location   = name;
    weather._lat        = lat;
    weather._lon        = lon;

    currentData = weather;
    Render.dashboard(weather);

  } catch (err) {
    UI.showAlert(err.message || 'Something went wrong. Please try again.');
  } finally {
    UI.setLoading(false);
  }
}

async function useGeolocation() {
  if (!navigator.geolocation) {
    UI.showAlert('Geolocation is not supported by your browser.');
    return;
  }

  const geoBtn = document.getElementById('geoBtn');
  geoBtn.disabled = true;
  UI.setLoading(true, 'Getting your location...');

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude: lat, longitude: lon } = pos.coords;
      try {
        UI.setLoading(true, 'Identifying your city...');
        const name = await API.reverseGeocode(lat, lon);

        UI.setLoading(true, 'Fetching weather...');
        const weather       = await API.fetchWeather(lat, lon);
        weather._location   = name;
        weather._lat        = lat;
        weather._lon        = lon;

        currentData = weather;
        Render.dashboard(weather);

      } catch (err) {
        UI.showAlert(err.message || 'Failed to load weather data.');
      } finally {
        UI.setLoading(false);
        geoBtn.disabled = false;
      }
    },
    (_err) => {
      UI.setLoading(false);
      geoBtn.disabled = false;
      UI.showAlert(
        'Location access was denied. Please search for a city manually.',
        'info'
      );
    }
  );
}


function setUnit(newUnit) {
  UI.setUnit(newUnit);
}


window.addEventListener('load', () => {

  setTimeout(() => {
    UI.setLoading(false);
    useGeolocation();   
  }, 600);
});
