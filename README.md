# Semana 03 — Guía paso a paso (detalle)

Esta guía te ayuda a avanzar en la Semana 03 partiendo de la plantilla que acabo de crear.

## Objetivos típicos de Semana 03
- Añadir un flujo más completo: listas con detalles, formularios pequeños, manejo de estado local/global, y trabajar en diseño de componentes.

## Estructura creada (ya tengo la plantilla)
- `bootcamp/semana-03/src/App.tsx` — punto de entrada local
- `bootcamp/semana-03/src/navigation/HomeStack.tsx` — Stack de Home
- `bootcamp/semana-03/src/navigation/DrawerNavigator.tsx` — Drawer con Home y Profile
- `bootcamp/semana-03/src/screens/*` — `HomeList.tsx`, `HomeDetail.tsx`, `ProfileScreen.tsx`, `SettingsScreen.tsx`

## Paso a paso — tareas recomendadas
1. Ejecutar la app y comprobar la pantalla principal de la semana:
   - `pnpm install` → `npx expo start -c` → cambiar temporalmente `./App.tsx` raíz si quieres arrancar `semana-03`.
2. Mejorar `HomeList`:
   - Implementar FlatList con datos de ejemplo (ID, title, subtitle).
   - Añadir un `onPress` que navegue a `HomeDetail` con el `id` y un `title`.
3. Implementar `HomeDetail`:
   - Mostrar `id` y `title` que vienen por `route.params`.
   - Añadir botón `Editar` que abra un modal o navegue a una pantalla de edición.
4. Crear una pantalla de formulario para editar un perfil (puede ser `ProfileScreen`):
   - Inputs controlados (name, email) y validaciones básicas.
   - Guardar en estado local y mostrar mensaje de confirmación.
5. (Opcional) Añadir `Context` o `zustand` para estado global entre pantallas.
6. Estilizar componentes con `StyleSheet` o `tailwind` (si lo prefieres).

## Checklist de aceptación (Semana 03)
- [ ] `HomeList` muestra una lista y navega correctamente a `HomeDetail` con parámetros.
- [ ] `HomeDetail` muestra los parámetros recibidos correctamente.
- [ ] `ProfileScreen` tiene un formulario funcional y guarda datos de ejemplo.
- [ ] `SettingsScreen` existe y es accesible desde el Drawer.

---

¿Quieres que implemente una solución ejemplo para los pasos 2,3 y 4 (ej. `semana-03/solutions`) para que los tengas resueltos y puedas compararlos o usarlos como base?