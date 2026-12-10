# UI 2: rediseño de pantallas

## Objetivo

Que cada pantalla se vea cuidada, clara y consistente usando el sistema visual de UI 1: jerarquía tipográfica, espaciado uniforme, tarjetas, estados vacíos y de carga bonitos, y modo oscuro correcto.

Esta tarea es **solo visual**. El comportamiento, los datos que se muestran y los flujos no cambian.

## Dependencia con UI 1

Empieza a migrar pantallas cuando esté en `main` el PR `feat/ui-theme-tokens` de UI 1. Mientras tanto:

1. Recorre la app con un usuario arquitecto y otro residente y haz capturas de cada pantalla.
2. Arma la propuesta visual (boceto en papel, Figma o capturas anotadas) y compártela con el equipo para acordar el estilo antes de programar.
3. Lista los colores, tamaños y patrones repetidos que encuentres y pásaselos a UI 1 para los tokens.

Tú **no editas** `src/lib/theme` ni los componentes base de `src/shared/components`. Si te falta un token o una variante, pídela en el PR de UI 1 o abre un issue. Así no se pisan.

## Alcance

**Puedes tocar**

- `src/modules/*/screens/**` y `src/modules/*/components/**`: JSX, estilos y composición visual.
- Nuevos componentes presentacionales dentro del módulo (`src/modules/<feature>/components`) cuando partan una pantalla grande.

**No toques**

- `hooks/`, `services/`, `actions/`, `repositories/`, `schemas/`, `utils/`, `interfaces/` ni `lib/` (salvo pedirlo a UI 1).
- Las llamadas a hooks dentro de las pantallas: qué hook se llama y qué se hace con su resultado no cambia. Solo cambia cómo se muestra.
- Las rutas de `src/app`.
- Los textos pueden mejorar su redacción, pero en español y sin cambiar el significado. Los mensajes de error que vienen del backend no se editan.

## Reglas de implementación

1. **Pantalla = contenedor; componente = presentación.** La pantalla llama hooks y pasa props. Los componentes reciben datos y callbacks; nunca llaman hooks de datos.
2. **Sin literales.** Colores, espaciados, radios y tamaños salen del tema mediante `createThemedStyles`. Nada de `style={{ color: '#64748b' }}`.
3. **Sin estilos en línea largos.** Los estilos van en `useStyles` al final del archivo. Un estilo en línea solo es válido si depende de una prop (por ejemplo, el ancho de una barra de progreso).
4. **Componentes pequeños.** Si un JSX supera ~80 líneas o mezcla dos responsabilidades, pártelo en componentes del módulo con nombres claros (`ProjectBudgetSummary`, no `Section2`).
5. **Reutiliza los componentes base** (`Screen`, `Card`, `AppButton`, `Banner`, `EmptyState`, `LoadingState`, `LoadErrorState`, `SavedDataNotice`, `TextField`, `FormTextField`). Si un patrón aparece en dos módulos, pídeselo a UI 1 como componente compartido.
6. **Listas.** Usa `FlatList`/`SectionList` con `keyExtractor` estable. No metas listas largas dentro de un `ScrollView`.
7. **Accesibilidad.** Etiquetas en botones con ícono, área táctil mínima de 44×44, contraste AA y soporte de letra grande. Los estados (cargando, error, vacío) deben ser comprensibles sin ver los colores.
8. **Animaciones**, si las usas, con `react-native-reanimated` (ya instalado), cortas (≤ 250 ms) y sin bloquear la interacción.
9. **Íconos** con `SymbolView` de `expo-symbols`, como en `src/app/(app)/(tabs)/_layout.tsx`. No agregues paquetes de íconos sin preguntar.

## Orden sugerido (un PR por módulo)

| PR | Rama | Pantallas | Puntos a cuidar |
| --- | --- | --- | --- |
| 1 | `style/auth-screens` | `LoginScreen` | Hoy tiene estilos en línea y `#ccc`. Pásala a `TextField`, `AppButton` y `Screen`. Agrega el logo de la app cuando exista. |
| 2 | `style/projects-screens` | Lista, nueva obra, detalle, info, obras asignadas | `ProjectCard`, `StatusTabs`, `SavedDataNotice` y `EmptyBudget` como tarjetas y banners del tema. El formulario de nueva obra ya está en `ProjectForm`. |
| 3 | `style/budget-screens` | `LoadBudgetScreen`, `BudgetCategoryCard`, `BudgetFileError`, `BudgetPreviewReview` | Ya está partida en `BudgetFileError` y `BudgetPreviewReview`. `BudgetCategoryCard` tiene literales en línea. Montos alineados a la derecha y con `formatMoney`. |
| 4 | `style/progress-screens` | Resumen, avances, nuevo/editar avance, rubro | Barras de progreso, chips de filtro, fotos y `OverBudgetWarning` con el tema. |
| 5 | `style/residents-screens` | Lista, nuevo residente, actividad | Estados vacíos claros cuando no hay residentes. |
| 6 | `style/profile-screen` | `ProfileScreen`, `ProfileDetails` | Aquí irá el selector de tema si UI 1 lo implementa. |

Antes de cada PR, ejecuta `git rebase origin/main` para recibir lo último de UI 1.

## Cómo probar cada PR

- Ingresa como **arquitecto** y como **residente**: cada rol ve pestañas y datos distintos (el residente no ve precios).
- Revisa los estados: cargando, vacío, error con "Reintentar", sin conexión (modo avión) y con datos.
- Revisa modo claro y oscuro, letra grande y una pantalla pequeña.
- Verifica que el comportamiento no cambió: crear una obra, cargar un presupuesto y registrar un avance siguen funcionando igual.

## Definición de terminado

- [ ] Las pantallas del módulo no tienen colores ni tamaños literales.
- [ ] Ningún hook, servicio, action ni schema cambió.
- [ ] Capturas antes/después en claro y oscuro en el PR.
- [ ] Probado como arquitecto y como residente.
- [ ] `npx tsc --noEmit` y `npm run lint` sin errores.
