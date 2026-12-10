# Notificaciones push remotas

## Objetivo

Cuando un **residente registra un avance** en una obra, el **arquitecto dueño de esa obra** recibe una notificación push en su teléfono, aunque la app esté cerrada. Al tocarla se abre el avance.

La primera versión cubre solo ese evento, pero el diseño debe permitir agregar otros (por ejemplo, "te asignaron una obra") sin reescribir nada.

## Cómo funciona

```
Teléfono del arquitecto                  Backend                         Expo Push Service → FCM
1. Pide permiso de notificaciones
2. Obtiene su Expo push token
3. POST /api/notifications/devices ───▶  guarda (usuario, token)
                                         ...
Teléfono del residente
4. POST /api/projects/:id/progress ────▶ guarda el avance (transacción)
                                         5. emite "progress.entry-registered"
                                         6. busca los tokens del arquitecto
                                         7. envía el mensaje ─────────────▶ entrega al teléfono
```

### Sobre el "esquema privado"

Lo que propone el profesor es correcto: el backend guarda en una tabla **propia y privada** qué dispositivos tiene cada usuario y su token de push. El token nunca se devuelve en una respuesta pública ni se comparte entre usuarios. El cliente solo lo registra y lo da de baja.

Si el profesor pide literalmente un esquema de PostgreSQL aparte, basta con declarar la entidad como `@Entity({ name: 'push_devices', schema: 'notifications' })`. Confírmalo con él antes de hacerlo, porque afecta las consultas y los respaldos.

### Por qué Expo Push Service

La app usa Expo con EAS. `expo-notifications` ya está instalado y entrega un `ExponentPushToken[...]` que sirve igual para Android e iOS. El backend envía a la API de Expo con `expo-server-sdk` y Expo reenvía a Firebase Cloud Messaging (FCM). Así no hay que integrar Firebase Admin en el backend.

## Configuración previa (una sola vez)

1. **Firebase**: crea un proyecto y registra una app Android con el package `com.pedroalay.architectureappmobile`. Descarga `google-services.json`.
2. **Credenciales FCM V1 en EAS**: en Firebase, *Configuración del proyecto → Cuentas de servicio → Generar nueva clave privada*. Súbela con `eas credentials` → Android → *Google Service Account Key for Push Notifications (FCM V1)*. Ese JSON es secreto: **nunca** va al repositorio.
3. **`google-services.json`**: si el repo es privado, colócalo en la raíz y apúntalo desde `app.json` con `android.googleServicesFile`. Si el repo es público, súbelo como variable de entorno de tipo archivo en EAS y pásalo desde `app.config.ts`. Decídelo con Pedro.
4. **Token de acceso de Expo** (recomendado): activa *Enhanced Security for Push Notifications* en el proyecto de expo.dev, crea un access token y guárdalo en el backend como `EXPO_ACCESS_TOKEN` en `.env`. Sin él, cualquiera que obtenga un push token podría enviarle mensajes.

Pedro es el dueño del proyecto en Expo y Firebase: pídele acceso o que haga estos pasos contigo.

---

## Parte A: backend (`architecture-app-backend`)

Lee el `AGENTS.md` del backend. Este módulo sigue la misma organización que `budget/` y `projects/`.

### Estructura

```
src/notifications/
  notifications.module.ts
  notifications.controller.ts          /api/notifications/devices
  push-device.service.ts               CRUD de PushDevice
  entities/push-device.entity.ts
  enums/push-platform.enum.ts
  dto/register-push-device.dto.ts
  interfaces/push-message.interface.ts
  services/expo-push-sender.service.ts adaptador de Expo: enviar y depurar tokens inválidos
  listeners/progress-registered.listener.ts
  templates/progress-registered.template.ts
```

### Entidad `PushDevice`

| Campo | Tipo | Notas |
| --- | --- | --- |
| `id` | uuid | PK |
| `user` | `ManyToOne(User)` | `onDelete: 'CASCADE'` |
| `token` | `text`, **único** | `ExponentPushToken[...]` |
| `platform` | enum `android` / `ios` | |
| `isActive` | bool | se apaga al cerrar sesión o si Expo dice que el token ya no existe |
| `createdAt` / `updatedAt` | timestamps | `updatedAt` sirve para depurar dispositivos viejos |

El token es único: un mismo teléfono que cambia de usuario **reasigna** la fila al usuario nuevo. Si no, el arquitecto anterior seguiría recibiendo notificaciones en un teléfono que ya no usa.

### Endpoints

| Método y ruta | Acceso | Cuerpo | Respuesta |
| --- | --- | --- | --- |
| `POST /api/notifications/devices` | `@Auth()` | `{ token, platform }` | `201`, `data: null` |
| `DELETE /api/notifications/devices/:token` | `@Auth()` | — | `200`, idempotente |

- `RegisterPushDeviceDto`: `token` con `@IsString()` y `@Matches(/^Expo(nent)?PushToken\[.+\]$/)`; `platform` con `@IsEnum(PushPlatform)`.
- El registro es un **upsert idempotente**: si el token existe, lo asigna al usuario actual, lo activa y actualiza `updatedAt`. Usa `upsert` de TypeORM o un `INSERT ... ON CONFLICT (token)`, no "buscar y luego insertar", que falla con dos llamadas simultáneas.
- `DELETE` desactiva el token **solo si pertenece al usuario autenticado**. Si no existe o es ajeno, responde igual `200` y no revela nada.
- Mensajes de éxito con `@ResponseMessage(MESSAGES.COMMON.*)`. Ninguna respuesta devuelve tokens.

### Disparar la notificación sin acoplar módulos

`progress` no debe importar `notifications`: la notificación es un efecto secundario del avance, no parte de la regla. Usa eventos de dominio con `@nestjs/event-emitter` (requiere aprobación de Pedro por ser dependencia nueva):

1. `EventEmitterModule.forRoot()` en `AppModule`.
2. Contrato del evento en `progress/events/progress-entry-registered.event.ts`:

   ```ts
   export const PROGRESS_ENTRY_REGISTERED = 'progress.entry-registered';

   export interface ProgressEntryRegisteredEvent {
     projectId: string;
     progressEntryId: string;
     recordedBy: { id: string; fullName: string };
   }
   ```

3. `RegisterProgressEntryUseCase` emite el evento **después** de que termine la transacción, nunca dentro. Si se emite dentro y luego hay rollback, el arquitecto recibiría un avance que no existe:

   ```ts
   const response = await this.dataSource.transaction(...);
   this.eventEmitter.emit(PROGRESS_ENTRY_REGISTERED, { ... });
   return response;
   ```

4. `ProgressRegisteredListener` en `notifications` escucha con `@OnEvent(PROGRESS_ENTRY_REGISTERED, { async: true })`:
   - Obtiene el nombre de la obra y el id del arquitecto mediante un **lookup de `projects`** (por ejemplo, `ProjectLookup.findNotificationTarget(projectId)`). No consulta el repositorio de `Project` directamente.
   - Si quien registró es el mismo arquitecto, no notifica.
   - Pide los tokens activos a `PushDeviceService`, arma el mensaje con la plantilla y llama a `ExpoPushSenderService`.
   - Atrapa y registra cualquier error con `Logger`. **Un fallo de notificación nunca hace fallar el registro del avance.**

### Plantillas de mensajes

Un archivo por tipo de notificación, con una función pura que devuelve el mensaje. Agregar un tipo nuevo es agregar una plantilla y un listener, sin tocar los existentes:

```ts
export function progressRegisteredMessage(input: ProgressRegisteredInput): PushMessage {
  return {
    title: `Nuevo avance en ${input.projectName}`,
    body: `${input.residentName} registró un avance.`,
    data: { type: 'progress.registered', projectId: input.projectId, progressEntryId: input.progressEntryId },
  };
}
```

`data.type` es el contrato con el móvil: el móvil decide a qué pantalla navegar según ese valor. Documenta cada tipo nuevo en esta guía.

### `ExpoPushSenderService`

- Usa `expo-server-sdk` con `EXPO_ACCESS_TOKEN` desde `ConfigService`.
- Valida con `Expo.isExpoPushToken` y agrupa con `chunkPushNotifications` (Expo acepta hasta 100 mensajes por solicitud).
- Lee los *tickets*: si uno trae `DeviceNotRegistered`, desactiva ese token mediante `PushDeviceService`.
- Envía con `channelId: 'progress'` (el mismo canal que crea el móvil) y `priority: 'high'`.
- *(Más adelante)* Los *receipts* se consultan unos minutos después del envío. Se pueden revisar con `@nestjs/schedule`. No hace falta en la primera versión.

### PRs del backend

1. **`feat/push-device-registration`**: entidad, DTO, servicio, controlador y módulo. Prueba con Postman o curl: registrar dos veces el mismo token, registrarlo con otro usuario y darlo de baja.
2. **`feat/progress-push-notification`**: evento, emisión en el caso de uso, lookup de proyecto, listener, plantilla y sender.

---

## Parte B: móvil (`architecture-app-mobile`)

Lee el `AGENTS.md` del móvil, sobre todo la tabla de capas (sección 4).

### Estructura

```
src/lib/notifications/
  notification-handler.ts     setNotificationHandler + canales de Android (se llama una vez)
  push-permission.ts          pedir y consultar permiso
  push-token.ts               obtener el Expo push token (solo dispositivo físico)
  notification-data.schema.ts Zod del campo data recibido
  notification-routes.ts      mapa type → ruta (Strategy map)
  local-notification.ts       el notifyLocal actual, sin console.log
src/modules/notifications/
  actions/register-push-device.action.ts
  actions/unregister-push-device.action.ts
  services/push-registration.service.ts
  hooks/usePushRegistration.ts
  hooks/useNotificationNavigation.ts
```

`src/lib/notifications.ts` (hoy un archivo suelto que usa `console.log`) se reemplaza por esta carpeta en el mismo PR. `NewProjectScreen` sigue mostrando su notificación local, importándola desde el nuevo archivo.

### Configuración nativa

- En `app.json`, agrega el plugin `expo-notifications` con `icon` (PNG blanco sobre transparente, 96×96; pídeselo a quien hace el logo) y `color` de marca. Agrega también `android.googleServicesFile`.
- Al cambiar la configuración nativa hay que hacer un **build nuevo** del dev client (`eas build --profile development --platform android`). Las notificaciones push remotas no funcionan en Expo Go ni en el emulador sin Google Play.

### Flujo de registro

`push-registration.service.ts` (TS puro, sin React) devuelve un resultado explícito:

```ts
type PushRegistrationResult =
  | { status: 'registered'; token: string }
  | { status: 'permission-denied' }
  | { status: 'unsupported' }     // emulador o web
  | { status: 'failed'; error: unknown };
```

Pasos de `registerPushDevice(session)`:

1. `Device.isDevice` (de `expo-device`, ya instalado). Si no es un dispositivo físico, devuelve `unsupported`.
2. Crea el canal de Android `progress` **antes** de pedir el token: en Android 13+ el diálogo de permiso aparece al crear el primer canal.
3. Pide el permiso. Si se niega, devuelve `permission-denied` y no vuelve a insistir en cada inicio.
4. `Notifications.getExpoPushTokenAsync({ projectId })`, con `projectId` leído de `Constants.expoConfig?.extra?.eas?.projectId`. Valídalo: nada de `!`.
5. Llama a la action `registerPushDevice({ token, platform })`.
6. Antes de terminar, comprueba `isSameSession(session)`: si el usuario cerró sesión mientras tanto, no hagas nada más.

`usePushRegistration()` se monta **una vez** en `src/app/(app)/_layout.tsx`, cuando ya hay sesión. Llama al servicio al montar y se suscribe a `Notifications.addPushTokenListener` para registrar el token nuevo si el sistema lo rota. Limpia la suscripción al desmontar.

Se registran todos los usuarios, arquitectos y residentes. El backend decide quién recibe cada notificación, así que agregar notificaciones para residentes no requiere cambios aquí.

### Cierre de sesión

En `src/lib/session/logout.ts`, antes de borrar el token de sesión (la baja necesita el `Authorization`), llama a `unregisterPushDevice` con un límite de tiempo corto (~3 s). Si falla, el logout continúa igual: nunca bloquees el cierre de sesión por la notificación. El backend también reasigna el token si otro usuario inicia sesión en ese teléfono.

### Al tocar una notificación

`useNotificationNavigation()`, montado también en `(app)/_layout.tsx`:

- Usa `Notifications.useLastNotificationResponse()`: cubre tanto la app abierta como la app cerrada (arranque en frío).
- Valida `notification.request.content.data` con el schema Zod. Si no es válido, lo ignora.
- Resuelve la ruta con un mapa, sin `if` ni `switch` por tipo:

  ```ts
  export const NOTIFICATION_ROUTES = {
    'progress.registered': (data) => `/projects/${data.projectId}/progress/${data.progressEntryId}`,
  } satisfies NotificationRouteMap;
  ```

- Navega con `router.push`. Si la obra ya no es accesible, la pantalla de detalle muestra su estado de error normal.

### Con la app abierta

`setNotificationHandler` ya muestra el banner. Además, al recibir `progress.registered`, invalida las queries de progreso de esa obra con la fábrica `progressKeys`, sin escribir keys a mano. Así el arquitecto ve el avance nuevo sin recargar.

### PRs del móvil

Empieza después de que el PR 1 del backend esté en `main`.

3. **`feat/push-device-registration`**: plugin y configuración, `lib/notifications/*`, actions, servicio, `usePushRegistration` y baja en el logout.
4. **`feat/push-notification-navigation`**: schema de `data`, mapa de rutas, `useNotificationNavigation` e invalidación de queries.

## Cómo probar de punta a punta

1. Teléfono A con el dev client nuevo: inicia sesión como arquitecto y acepta el permiso. Revisa en la base que exista la fila en `push_devices`.
2. Teléfono B (o Postman con el token del residente): registra un avance en una obra de ese arquitecto.
3. A recibe la notificación con la app abierta, en segundo plano y cerrada. Al tocarla, se abre el avance.
4. Cierra sesión en A y registra otro avance: A ya no recibe nada.
5. Inicia sesión en A con otro arquitecto: el token queda asignado al nuevo usuario.
6. Para aislar problemas, envía una notificación manual con la herramienta web de Expo (expo.dev/notifications) al token de A.

## Errores comunes

- **No llega nada en Android**: faltan las credenciales FCM V1 en EAS, o falta `google-services.json`, o el build es anterior a la configuración.
- **`getExpoPushTokenAsync` falla**: falta `projectId`, o se está probando en el emulador sin Google Play.
- **Llega al usuario equivocado**: el upsert no reasigna el token, o el logout no lo da de baja.
- **El avance falla cuando Expo no responde**: el envío se está esperando dentro del caso de uso o de la transacción. Debe ir en el listener asíncrono.

## Definición de terminado

- [ ] Un avance registrado por un residente notifica solo al arquitecto dueño de la obra.
- [ ] Ningún endpoint devuelve tokens. La baja es idempotente y no revela tokens ajenos.
- [ ] Un fallo al enviar no afecta el registro del avance y queda en el log.
- [ ] Al tocar la notificación se abre el avance, con la app abierta o cerrada.
- [ ] Cerrar sesión deja de enviar notificaciones a ese teléfono.
- [ ] Lint y `tsc` pasan en ambos repos.
