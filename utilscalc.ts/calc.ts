// utils/calc.ts

export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Rayon de la Terre en KM
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // retour en KM
}

export function estimateTime(distanceKm: number) {
  return Math.round((distanceKm / 40) * 60); // moyenne 40 km/h
}

export function calculatePrice(distanceKm: number, isNight: boolean = false) {
  const start = 7.5; // prise en charge Casablanca
  const dayRate = 1.5;
  const nightRate = 2.0;

  const rate = isNight ? nightRate : dayRate;

  return start + distanceKm * rate;
}
