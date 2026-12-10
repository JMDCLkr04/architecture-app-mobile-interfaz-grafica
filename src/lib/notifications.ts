import { AndroidImportance } from 'expo-notifications';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const ANDROID_CHANNEL_ID = 'default';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// Android solo muestra notificaciones que pertenecen a un canal; crearlo dos veces no tiene efecto.
async function ensureAndroidChannel(): Promise<void> {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(ANDROID_CHANNEL_ID, {
    name: 'Notificaciones',
    importance: AndroidImportance.HIGH,
  });
}

async function ensurePermission(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;

  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

// Muestra una notificación inmediata en este teléfono. Si falla, la acción que la pidió ya terminó bien.
export async function notifyLocal(title: string, body: string, data?: Record<string, unknown>): Promise<void> {
  try {
    await ensureAndroidChannel();
    if (!(await ensurePermission())) return;
    await Notifications.scheduleNotificationAsync({ content: { title, body, data }, trigger: null });
  } catch {
    // Una notificación local es informativa: no debe romper el flujo que la pidió.
  }
}
