export interface Coordinates {
  lat: number;
  lon: number;
}

export function toCoordinates(lat?: string | null, lon?: string | null): Coordinates | null {
  if (!lat || !lon) return null;
  const la = Number(lat);
  const lo = Number(lon);
  return Number.isFinite(la) && Number.isFinite(lo) ? { lat: la, lon: lo } : null;
}
