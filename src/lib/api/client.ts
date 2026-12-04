import axios from 'axios';

import { toApiError } from '@/lib/api/error';
import { getSession, useSessionStore } from '@/lib/session';

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const session = getSession();
  if (session) config.headers.Authorization = `Bearer ${session.token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const apiError = toApiError(error);

    // token vencido o inválido en una ruta protegida
    if (apiError.status === 401 && getSession()) {
      void useSessionStore.getState().logout();
    }

    return Promise.reject(apiError);
  },
);
