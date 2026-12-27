# Fase 2: Ceremonia de Entrada — De la Bóveda al Triángulo

## Objetivo de la Fase 2
Implementar la coreografía animada de la **Ceremonia de Entrada** sobre el plano SVG vertical construido en la Fase 1: los oficiales parten formados en **Bóveda** (fuera de la puerta del Occidente), ingresan **de 2 en 2 de forma estrictamente secuencial**, recorren los pasillos perimetrales ("líneas rojas") y quiebran en diagonal hasta quedar ubicados en sus posiciones exactas dentro del **Triángulo**.

> **Alcance:** En esta fase se implementa únicamente el despliegue desde la Bóveda hasta completar la formación del Triángulo. No se deben modificar las proporciones ni la arquitectura interna del templo validado en la Fase 1.

---

## Archivos de Referencia en `docs/`
- **`docs/Boveda.png`**: Orden exacto de las dos columnas formadas fuera de la puerta y dirección de entrada (indicada por la flecha).
- **`docs/Triangulo.png`**: Ubicación exacta de cada oficial dentro de la formación final del Triángulo.
- **`docs/SalaCapitularConLetras.png`**: Referencia de holgura y carriles interiores (zona A–B frente a la puerta, paso detrás del 1C y pasillos entre bancas y Altar).
- **`docs/SalaCapitularSinLetras.png`**: Plano base limpio ya vectorizado en Fase 1.

---

## Reglas Coreográficas Obligatorias

### 1. Formación Inicial: Bóveda (fuera de la puerta)
- Antes de iniciar la animación, todos los oficiales están formados en **dos columnas paralelas (de 2 en 2)** **fuera de la puerta del Occidente** (parte inferior del SVG), respetando exactamente el lado (columna izquierda vs. columna derecha) y el orden definidos en `docs/Boveda.png`.
- **Puntos de control obligatorios del orden de ingreso:**
  - **Primera pareja en entrar:** `MC` (Maestro Consejero) y `C` (Capellán).
  - **Última pareja en entrar:** `4P` (Cuarto Preceptor) y `T` (Tesorero).
  - Todas las parejas intermedias deben extraerse fielmente de `docs/Boveda.png`, siguiendo la dirección de la flecha desde la punta hacia la cola.
- Extender ligeramente el `viewBox` hacia abajo (debajo del muro del Occidente) para crear un **área exterior de espera (vestíbulo/bóveda)** limpia y discreta donde se vea claramente la fila de parejas esperando su turno, sin deformar ni encoger el templo de la Fase 1.

### 2. Regla de Sincronización Estricta (Turno por Pareja)
- **NO** entran todos en fila continua simultáneamente.
- **Disparo secuencial:** La Pareja 1 (`MC` y `C`) ingresa y realiza todo su recorrido hasta detenerse en su posición final del Triángulo. **Recién cuando ambos oficiales de la pareja actual llegan a su lugar en el Triángulo**, comienza el ingreso de la Pareja 2, y así sucesivamente de 2 en 2 hasta que entra la última pareja (`4P` y `T`) y el Triángulo queda completo.
- Mientras las parejas esperan fuera de la puerta, pueden avanzar un paso hacia adelante en la fila de la Bóveda cada vez que la pareja delantera entra al templo (opcional pero recomendado para realismo visual).

### 3. Recorrido de Cada Pareja (3 Tramos)
Cada pareja sigue un movimiento fluido, sincronizado y simétrico:

1. **Tramo 1 — Ingreso por la puerta y apertura (Occidente):**
   - La pareja cruza la puerta centrada del muro inferior (zona A–B) y se abre inmediatamente hacia los costados (uno hacia la izquierda y otro hacia la derecha), pasando **por detrás del escritorio y silla del 1C**, rodeando limpiamente las sillas de los Mayordomos y la silla del 2D sin atravesar ningún mueble.
2. **Tramo 2 — Recorrido lateral ("líneas rojas"):**
   - Ambos oficiales suben en paralelo hacia el Oriente por los pasillos interiores (por dentro de las bancas laterales y respetando la estación lateral izquierda y el Altar).
   - El recorrido lateral continúa en línea recta hasta el punto de quiebre superior (a la altura del extremo superior de la zona del Altar / inicio de la parte superior de las bancas).
3. **Tramo 3 — Quiebre en diagonal hacia el Triángulo:**
   - Al llegar al extremo del recorrido lateral, cada oficial gira y camina **en línea diagonal** directo hacia su coordenada final asignada en el Triángulo (en el área abierta entre el Altar y la estación del 1C), respetando fielmente la posición que le corresponde en `docs/Triangulo.png`.
   - Ambos miembros de la pareja deben coordinar su velocidad o duración de tramo para llegar de forma armoniosa y habilitar de inmediato a la pareja siguiente.

---

## Arquitectura Técnica Sugerida

### 1. Datos desacoplados y verificables (`src/data/entranceCeremony.ts`)
Centralizar toda la definición coreográfica en un módulo de datos limpio y fácil de auditar/ajustar:
- Lista ordenada de `pairs`: `[{ order: 1, left: '...', right: '...' }, ...]` con la etiqueta/sigla y nombre completo de cada oficial.
- Puntos de ruta (`waypoints`) del carril izquierdo y carril derecho expresados en las coordenadas exactas del `viewBox` de `TempleFloorPlan`.
- Mapa de coordenadas finales `trianglePositions[officerId] = { x, y }` dentro del área libre entre el Altar y el 1C, respetando geometría y espaciado uniforme para que las fichas no se superpongan.
- Generador de `polyline` / path continuo por oficial: `[puntoEnBoveda, puerta, aperturaOccidente, esquinaInferior, finLineaRoja, posicionEnTriangulo]`.

### 2. Uso de las Capas del SVG de Fase 1
Respetar la estructura `<g>` ya creada en `TempleFloorPlan.tsx`:
- **`<g id="layer-guides">`**:
  - Renderizar (cuando el usuario active el modo guías) las dos **líneas rojas** del recorrido perimetral, las líneas diagonales de referencia y el contorno sutil del Triángulo.
- **`<g id="layer-officers">`**:
  - Renderizar las fichas circulares de cada oficial con su sigla clara y legible (`MC`, `C`, `1C`, `4P`, `T`, etc.).
  - Diferenciar visualmente 3 estados:
    1. **En espera (Bóveda):** estilo neutro/atenuado fuera de la puerta.
    2. **En marcha (Pareja activa):** resaltado nítido (ej. borde o halo de acento) para seguir fácilmente quién está entrando.
    3. **Posicionado (Triángulo):** estado firme y limpio en su puesto definitivo.

### 3. Motor de Animación y Controles de UI
Construir controles limpios dentro del workspace de la Ceremonia de Entrada (solo activos cuando la ceremonia seleccionada es la de Entrada, o listos para reutilizar en futuras ceremonias):
- **Play / Pausa** (`requestAnimationFrame` con `deltaTime` para movimiento suave a 60fps).
- **Reiniciar** (devuelve a todos los oficiales a la Bóveda).
- **Paso a paso por pareja** (`Pareja anterior` / `Siguiente pareja`) para saltar instantáneamente a ver el ingreso de cualquier pareja específica.
- **Control de velocidad**: `0.5x`, `1x`, `1.5x`, `2x`.
- **Toggle de guías visuales**: botón para mostrar/ocultar las líneas rojas y la silueta guía del Triángulo.
- **Indicador de estado actual**: mostrar en pantalla qué pareja está ingresando (ej. *"Pareja 1 de N: MC y Capellán — Avanzando hacia el Triángulo"*), y un estado final claro cuando el Triángulo esté completo.

---

## Criterios de Aceptación de la Fase 2
- [ ] Todos los oficiales aparecen inicialmente formados de 2 en 2 en la Bóveda fuera de la puerta del Occidente, en el orden exacto de `docs/Boveda.png`.
- [ ] La primera pareja en entrar son `MC` y `C` (Capellán) y la última son `4P` y `T` (Tesorero).
- [ ] Ninguna pareja empieza a entrar antes de que la pareja anterior haya llegado completamente a sus posiciones en el Triángulo.
- [ ] Los recorridos pasan detrás del escritorio del 1C, suben por los pasillos interiores sin chocar con bancas, escritorios ni el Altar, y quiebran en diagonal hasta su puesto exacto según `docs/Triangulo.png`.
- [ ] Las fichas del Triángulo final quedan alineadas, legibles y sin solaparse entre sí ni con el Altar o el 1C.
- [ ] Los controles de Play/Pausa, Reiniciar, Velocidad, Paso por pareja y Toggle de guías funcionan correctamente y sin desincronizar posiciones.