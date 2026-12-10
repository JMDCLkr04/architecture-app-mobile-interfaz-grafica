# Logo e ícono de la app

## Objetivo

Reemplazar el ícono y la pantalla de inicio (splash) de plantilla de Expo por la identidad de la app, para que el build de Android se instale con su propio logo y nombre.

## Estado actual

`app.json` apunta a los assets de plantilla:

| Uso | Clave en `app.json` | Archivo actual |
| --- | --- | --- |
| Ícono general | `expo.icon` | `assets/images/icon.png` (1024×1024) |
| Android adaptativo, primer plano | `android.adaptiveIcon.foregroundImage` | `assets/images/android-icon-foreground.png` (512×512) |
| Android adaptativo, fondo | `android.adaptiveIcon.backgroundImage` y `backgroundColor` (`#E6F4FE`) | `assets/images/android-icon-background.png` |
| Android 13+, ícono temático | `android.adaptiveIcon.monochromeImage` | `assets/images/android-icon-monochrome.png` |
| Splash | plugin `expo-splash-screen` (`image`, `backgroundColor: #208AEF`, `imageWidth: 76`) | `assets/images/splash-icon.png` |
| Web | `web.favicon` | `assets/images/favicon.png` |
| iOS | `ios.icon` | `assets/expo.icon` (formato Icon Composer) |

El nombre visible bajo el ícono es `expo.name`: hoy dice `architecture-app-mobile`.

## Alcance

**Puedes tocar**: `assets/images/`, `assets/expo.icon` y en `app.json` solo `name`, `icon`, `ios.icon`, `android.adaptiveIcon`, `web.favicon` y la configuración del plugin `expo-splash-screen`.

**No cambies** `slug`, `scheme`, `android.package` ni `extra.eas.projectId`. Esos valores ligan la app con EAS, con los enlaces profundos y con la instalación existente. Si cambian, los builds y las notificaciones push se rompen.

## Pasos

### 1. Diseña el logo

- Acuerda con el equipo el concepto y los colores. Usa el azul de marca que defina UI 1 en el tema, para que ícono, splash y app combinen.
- Trabaja en vector (SVG, Figma, Illustrator o Inkscape) y exporta PNG desde el vector. No escales un PNG pequeño.
- Debe leerse a 48 px: formas simples, sin texto pequeño ni detalles finos.

### 2. Exporta los archivos

| Archivo | Tamaño | Requisitos |
| --- | --- | --- |
| `icon.png` | 1024×1024 | Fondo opaco y sin esquinas redondeadas: el sistema aplica la máscara. |
| `android-icon-foreground.png` | 1024×1024 | Fondo transparente. El logo cabe dentro del círculo central de ~66 % (zona segura). Android recorta los bordes y los anima. |
| `android-icon-background.png` | 1024×1024 | Color plano o patrón sutil. Si es un color plano, puedes borrar la imagen y dejar solo `backgroundColor`. |
| `android-icon-monochrome.png` | 1024×1024 | Silueta de un solo color sobre transparente. Android la tiñe con el color del fondo de pantalla. |
| `splash-icon.png` | ~1024×1024 | Logo sobre transparente. El tamaño en pantalla lo controla `imageWidth`. |
| `favicon.png` | 48×48 | Versión simplificada. |

Conserva los nombres de archivo para que `app.json` cambie lo mínimo. Optimiza los PNG (por ejemplo con `oxipng` o TinyPNG): hoy `icon.png` pesa ~800 KB.

### 3. Ajusta `app.json`

- `name`: el nombre corto de la app, como lo verá el usuario (cabe bajo el ícono, ~12 caracteres).
- `android.adaptiveIcon.backgroundColor`: el color de fondo del logo.
- Plugin `expo-splash-screen`: `backgroundColor` de marca e `imageWidth` acorde al logo (prueba entre 150 y 200). Si UI 1 implementa modo oscuro, agrega la variante `dark` del plugin con `backgroundColor` e `image` propios.
- iOS: actualiza `assets/expo.icon` con Icon Composer o apunta `ios.icon` a `./assets/images/icon.png`. Hoy solo se compila Android, pero no dejes el ícono de plantilla.

### 4. Limpia la plantilla

Comprueba si los assets de ejemplo se usan antes de borrarlos:

```bash
grep -rn "react-logo\|expo-logo\|expo-badge\|logo-glow\|tutorial-web" src app.json
```

Borra solo los que no aparezcan.

### 5. Verifica

El ícono y el splash son nativos: **no cambian con recarga en caliente ni en el dev client ya instalado**. Hace falta un build nuevo.

- Revisión rápida sin build: `npx expo prebuild --platform android --clean` genera `android/` (está en `.gitignore`; no lo subas). Revisa `android/app/src/main/res/mipmap-*`.
- `npx expo-doctor` no debe reportar problemas con los assets.
- Build de prueba: `eas build --platform android --profile preview`. Necesitas acceso al proyecto de Expo: pídele a Pedro que te agregue o que lance el build desde tu rama.
- Instala el APK y revisa el ícono en el launcher, en el cajón de apps, con el ícono temático activo (Android 13+), en ajustes de la app y el splash al abrirla.

## PRs esperados

1. **`chore/app-icon`**: assets nuevos, `app.json` y borrado de la plantilla no usada. Adjunta capturas del launcher, del ícono temático y del splash tomadas del APK de prueba.
2. Si UI 2 quiere el logo dentro de la app (por ejemplo, en Login), entrega un `assets/images/logo.png` con fondo transparente en ese mismo PR. UI 2 lo coloca en la pantalla.

## Definición de terminado

- [ ] El APK instalado muestra el logo propio en el launcher y en el splash.
- [ ] El ícono adaptativo no se recorta en máscaras circulares ni cuadradas.
- [ ] `slug`, `package`, `scheme` y `projectId` sin cambios.
- [ ] Sin assets de plantilla sin uso.
