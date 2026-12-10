// Texto JSON guardado en SQLite: si está dañado devuelve null en vez de lanzar.
export function parseStoredJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
