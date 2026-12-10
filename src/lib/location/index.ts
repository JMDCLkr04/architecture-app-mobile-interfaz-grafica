import * as Location from 'expo-location';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export type LocationResult =
  | { status: 'captured'; coordinates: Coordinates }
  | { status: 'denied' }
  | { status: 'unavailable' };

const LOCATION_TIMEOUT_MS = 10_000;
// Sin señal el GPS puede tardar más: una posición de hace pocos minutos sigue siendo de la obra.
const LAST_KNOWN_MAX_AGE_MS = 5 * 60_000;
// El backend acepta hasta 7 decimales (~1 cm), más que la precisión del GPS.
const COORDINATE_DECIMALS = 7;

export async function getCurrentCoordinates(): Promise<LocationResult> {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (!permission.granted) return { status: 'denied' };

  const position = (await readCurrentPosition()) ?? (await readRecentPosition());
  if (!position) return { status: 'unavailable' };

  return { status: 'captured', coordinates: toCoordinates(position.coords) };
}

async function readCurrentPosition(): Promise<Location.LocationObject | null> {
  try {
    return await withTimeout(
      Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }),
      LOCATION_TIMEOUT_MS,
    );
  } catch {
    return null;
  }
}

async function readRecentPosition(): Promise<Location.LocationObject | null> {
  try {
    return await Location.getLastKnownPositionAsync({ maxAge: LAST_KNOWN_MAX_AGE_MS });
  } catch {
    return null;
  }
}

function toCoordinates({ latitude, longitude }: Coordinates): Coordinates {
  return {
    latitude: Number(latitude.toFixed(COORDINATE_DECIMALS)),
    longitude: Number(longitude.toFixed(COORDINATE_DECIMALS)),
  };
}

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<null>((resolve) => { timer = setTimeout(() => resolve(null), ms); });

  try {
    return await Promise.race([promise, timeout]);
  } finally {
    clearTimeout(timer);
  }
}
