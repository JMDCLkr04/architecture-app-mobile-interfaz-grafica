// Consultas que responden con la copia guardada cuando no hay conexión.
export const OFFLINE_QUERY_OPTIONS = {
  // Sin conexión el servicio responde con la copia guardada: la consulta no debe quedar en pausa.
  networkMode: 'always',
  // Esa copia cuenta como dato fresco: al volver la red se pide igual al servidor.
  refetchOnReconnect: 'always',
} as const;
