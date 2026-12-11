# UI 1: sistema visual y modo oscuro

## Objetivo

Dar una base visual coherente con soporte de tema claro, oscuro y alto contraste. Las pantallas y componentes compartidos leen colores desde el tema activo, sin literales de color.

Esta tarea es **solo visual**. No cambia datos, endpoints, validaciones ni navegación.

## Implementación actual

- `src/lib/theme/palettes.ts`: tokens semánticos (`ThemeColors`) y tres paletas: `light`, `dark`, `highContrast`. Los valores hex viven solo aquí.
- `src/lib/theme/theme.storage.ts`: persiste la preferencia (`theme_mode`) en SecureStore.
- `src/lib/theme/theme.store.ts`: store Zustand con `mode`, `isHydrated`, `hydrate()` y `setMode()`. `useThemeColors()` expone la paleta activa.
- `src/lib/theme/use-themed-styles.ts`: `useThemedStyles(factory)` crea/memoriza estilos por paleta (`useMemo` con dependencia de `colors`).
- `src/lib/theme/index.ts`: exporta la API pública (`useThemeColors`, `useThemeStore`, `useThemedStyles`, tokens de spacing/radius/fontSize/hitSlop).
- `src/app/_layout.tsx`: hidrata sesión y tema; espera ambas hidrataciones y aplica `StatusBar` + `contentStyle` según el tema.
- `src/app/(app)/_layout.tsx`, `src/app/(app)/(tabs)/_layout.tsx`, `src/app/(auth)/_layout.tsx`: aplican fondo/colores de navegación con el tema.
- `src/modules/profile/components/ThemeSelector.tsx`: selector de apariencia (Claro / Oscuro / Alto contraste) en Perfil.

## Uso en componentes

```ts
const styles = useThemedStyles(createStyles);

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { backgroundColor: colors.surface, borderColor: colors.border },
    title: { color: colors.text },
  });
}
```

Si el componente además necesita un color directo (por ejemplo `Button color={...}`), usa `useThemeColors()` junto con `useThemedStyles()`.

## Notas

- La preferencia se guarda en SecureStore por consistencia con el almacenamiento existente; es una preferencia visual (no secreta).
- Contraste revisado para texto en alto contraste (primario claro sobre fondo negro).
- Quedan oportunidades de limpieza visual fuera de este alcance (componentes con estilos en línea heredados, unificación mayor de componentes base).

## Verificación

- `npx tsc --noEmit`
- `npm run lint`
- Revisar modo claro, oscuro y alto contraste en login, tabs, listas, detalle de obra, formulario de avance, residentes y perfil.
