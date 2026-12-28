# Contexto del proyecto

## Qué se ha creado

**Guía Visual de Ceremonias DeMolay** es una aplicación web para ensayar visualmente los movimientos de piso de ceremonias de la Orden DeMolay Bolivia. Está construida con React, TypeScript, Vite, Tailwind CSS y `lucide-react`.

## Estado actual de la aplicación

- La aplicación tiene un menú principal con cinco ceremonias:
  - Apertura — Grado Iniciático.
  - Ceremonia de Clausura.
  - Apertura — Grado DeMolay.
  - Ceremonia de Iniciación.
  - Ceremonia de Elevación.
- Cada ceremonia muestra su número, categoría, descripción y diagramas asociados.
- Al seleccionar una ceremonia se abre un espacio de trabajo con botón para volver al menú.
- El encabezado incluye identidad visual de Orden DeMolay Bolivia y cambio entre tema oscuro y claro.
- El plano de la Sala Capitular se dibuja como SVG responsivo, vertical y con Oriente arriba y Occidente abajo.
- El SVG está separado en capas: piso, muros, tarima del Oriente, mobiliario, altar, guías y oficiales.
- El plano incluye puerta occidental, tarima, sillas, escritorios, cuatro bancas, altar y siete velas.

## Ceremonia de Entrada

La ceremonia `apertura-iniciatico` tiene una primera versión interactiva:

- Diez parejas de oficiales definidas en [`src/data/entranceCeremony.ts`](../src/data/entranceCeremony.ts).
- Mariscal con recorrido inicial separado.
- Posiciones iniciales en la Bóveda y posiciones finales en el Triángulo.
- Rutas con ingreso, apertura, recorrido lateral y quiebre diagonal.
- Animación secuencial por pareja mediante `requestAnimationFrame`.
- Controles de reproducir/pausar, reiniciar, pareja anterior, siguiente pareja, velocidad y guías.
- Oficiales con estados visuales de espera, activos y posicionados.

## Organización del código

- [`src/App.tsx`](../src/App.tsx): estado global de tema y ceremonia seleccionada.
- [`src/components/MainMenu.tsx`](../src/components/MainMenu.tsx): biblioteca de ceremonias.
- [`src/components/CeremonyWorkspace.tsx`](../src/components/CeremonyWorkspace.tsx): espacio de ensayo y controles de animación.
- [`src/components/TempleFloorPlan.tsx`](../src/components/TempleFloorPlan.tsx): plano SVG y capas visuales.
- [`src/data/ceremonies.ts`](../src/data/ceremonies.ts): catálogo de ceremonias.
- [`src/data/entranceCeremony.ts`](../src/data/entranceCeremony.ts): parejas, rutas y coordenadas del Triángulo.
- [`src/styles.css`](../src/styles.css): tema, componentes visuales y responsividad.

## Plan de trabajo documentado

- [`phases/fase-1-templo.md`](./phases/fase-1-templo.md): plano base vertical de la Sala Capitular.
- [`phases/fase-2-entrada-triangulo.md`](./phases/fase-2-entrada-triangulo.md): recorrido animado desde la Bóveda hasta el Triángulo.

## Referencias visuales

Las imágenes están reunidas en [`references/`](./references/), con nombres normalizados:

- [`templo-sin-letras.webp`](./references/templo-sin-letras.webp): plano limpio de referencia.
- [`templo-definitivo.png`](./references/templo-definitivo.png): plano auxiliar con distribución y letras.
- [`boveda.png`](./references/boveda.png): formación inicial fuera de la puerta.
- [`triangulo.png`](./references/triangulo.png): formación final de oficiales.
- [`direccion-entrada-triangulo.png`](./references/direccion-entrada-triangulo.png): referencia de dirección del movimiento.

## Próximos pasos

1. Comparar el SVG con las referencias visuales y ajustar proporciones, coordenadas y rutas.
2. Verificar visualmente el orden exacto de las parejas contra la referencia de la Bóveda.
3. Completar los criterios de aceptación pendientes de las Fases 1 y 2.
4. Añadir las coreografías y controles de las demás ceremonias.
5. Ejecutar `npm run build` después de cada cambio importante.
