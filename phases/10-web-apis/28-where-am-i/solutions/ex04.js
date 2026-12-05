// Asks the browser where the user is, and shows what it answers.
// The location never leaves this page: nothing here is sent anywhere.
const findButton = document.querySelector('#find');
const trackButton = document.querySelector('#track');
const stopButton = document.querySelector('#stop');
const status = document.querySelector('#status');
const result = document.querySelector('#result');
const updates = document.querySelector('#updates');
let watchId = null;
let count = 0;

// A landmark to measure against: the Gateway of India, in Mumbai.
const LANDMARK = { name: 'the Gateway of India', lat: 18.922, lon: 72.8347 };

/**
 * The distance in kilometres between two points on the Earth (the haversine formula).
 * The Earth is treated as a sphere with a radius of 6371 km, which is close enough for a page like this.
 */
function distanceKm(lat1, lon1, lat2, lon2) {
  const rad = (deg) => (deg * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a));
}

/** Writes a position into the page. */
function show(position) {
  const { latitude, longitude, accuracy } = position.coords;
  document.querySelector('#lat').textContent = latitude.toFixed(4);
  document.querySelector('#lon').textContent = longitude.toFixed(4);
  document.querySelector('#acc').textContent = accuracy >= 1000 ? (accuracy / 1000).toFixed(1) + ' km' : Math.round(accuracy) + ' m';
  document.querySelector('#distance').textContent =
    distanceKm(latitude, longitude, LANDMARK.lat, LANDMARK.lon).toFixed(1) + ' km from ' + LANDMARK.name;
  result.hidden = false;
  count += 1;
  updates.textContent = String(count);
}

/** Turns an error code into something a person can act on. */
function explain(error) {
  if (error.code === error.PERMISSION_DENIED) return 'Permission denied. The page cannot know where you are unless you allow it.';
  if (error.code === error.POSITION_UNAVAILABLE) return 'Your position is not available right now. Try again outdoors or on a different network.';
  if (error.code === error.TIMEOUT) return 'Finding your position took too long. Try again.';
  return 'Something went wrong: ' + error.message;
}

if (!('geolocation' in navigator)) {
  status.textContent = 'This browser does not support geolocation.';
  for (const b of [findButton, trackButton]) b.disabled = true;
}

findButton.addEventListener('click', () => {
  status.textContent = 'Asking the browser...';
  navigator.geolocation.getCurrentPosition(
    (position) => { status.textContent = 'Found you.'; show(position); },
    (error) => { status.textContent = explain(error); },
    { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 },
  );
});

trackButton.addEventListener('click', () => {
  if (watchId !== null) return;
  status.textContent = 'Tracking...';
  watchId = navigator.geolocation.watchPosition(
    show,
    (error) => { status.textContent = explain(error); },
    { enableHighAccuracy: true },
  );
  trackButton.disabled = true;
  stopButton.disabled = false;
});

stopButton.addEventListener('click', () => {
  navigator.geolocation.clearWatch(watchId);
  watchId = null;
  status.textContent = 'Stopped.';
  trackButton.disabled = false;
  stopButton.disabled = true;
});
