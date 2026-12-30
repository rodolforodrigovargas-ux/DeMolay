# Fase 2: Ceremonia de Entrada — De la Bóveda al Triángulo

## Objetivo de la Fase 2
Implementar la coreografía animada de la **Ceremonia de Entrada** sobre el plano SVG vertical construido en la Fase 1: los oficiales parten formados en **Bóveda** (fuera de la puerta del Occidente), ingresan **de 2 en 2 de forma estrictamente secuencial**, recorren los pasillos perimetrales ("líneas rojas") y quiebran en diagonal hasta quedar ubicados en sus posiciones exactas dentro del **Triángulo**.

> **Alcance:** En esta fase se implementa únicamente el despliegue desde la Bóveda hasta completar la formación del Triángulo. No se deben modificar las proporciones ni la arquitectura interna del templo validado en la Fase 1.

---

## Archivos de Referencia
- **[`boveda.png`](../references/boveda.png)**: Orden exacto de las dos columnas formadas fuera de la puerta y dirección de entrada (indicada por la flecha).
- **[`triangulo.png`](../references/triangulo.png)**: Ubicación exacta de cada oficial dentro de la formación final del Triángulo.
- **[`templo-definitivo.png`](../references/templo-definitivo.png)**: Referencia de holgura y carriles interiores (zona A–B frente a la puerta, paso detrás del 1C y pasillos entre bancas y Altar).
- **[`templo-sin-letras.webp`](../references/templo-sin-letras.webp)**: Plano base limpio ya vectorizado en Fase 1.

---

## Reglas Coreográficas Obligatorias

### 1. Formación Inicial: Bóveda (fuera de la puerta)
- Antes de iniciar la animación, todos los oficiales están formados en **dos columnas paralelas (de 2 en 2)** **fuera de la puerta del Occidente** (parte inferior del SVG), respetando exactamente el lado (columna izquierda vs. columna derecha) y el orden definidos en [`boveda.png`](../references/boveda.png).
- **Puntos de control obligatorios del orden de ingreso:**
  - **Primera pareja en entrar:** `MC` (Maestro Consejero) y `C` (Capellán).
  - **Última pareja en entrar:** `4P` (Cuarto Preceptor) y `T` (Tesorero).
  - Todas las parejas intermedias deben extraerse fielmente de [`boveda.png`](../references/boveda.png), siguiendo la dirección de la flecha desde la punta hacia la cola.
- Extender ligeramente el `viewBox` hacia abajo (debajo del muro del Occidente) para crear un **área exterior de espera (vestíbulo/bóveda)** limpia y discreta donde se vea claramente la fila de parejas esperando su turno, sin deformar ni encoger el templo de la Fase 1.

### 2. Regla de Sincronización Estricta (Turno por Pareja)
- **NO** entran todos en fila continua simultáneamente.
- **Disparo secuencial:** La Pareja 1 (`MC` y `C`) ingresa y realiza todo su recorrido hasta detenerse en su posición final del Triángulo. **Recién cuando ambos oficiales de la pareja actual llegan a su lugar en el Triángulo**, comienza el ingreso de la Pareja 2, y así sucesivamente de 2 en 2 hasta que entra la última pareja (`4P` y `T`) y el Triángulo queda completo.
- Cuando una pareja termina su recorrido y queda en el Triángulo, todas las parejas que esperan avanzan animadamente un puesto en sus columnas. La siguiente pareja inicia su ingreso desde la primera posición junto a la puerta; se conserva el orden y la separación de la fila.

### 3. Recorrido de Cada Pareja (3 Tramos)
Cada pareja sigue un movimiento fluido, sincronizado y simétrico:

1. **Tramo 1 — Ingreso por la puerta y apertura (Occidente):**
   - La pareja cruza la puerta centrada del muro inferior (zona A–B) y se abre inmediatamente hacia los costados (uno hacia la izquierda y otro hacia la derecha), pasando **por detrás del escritorio y silla del 1C**, rodeando limpiamente las sillas de los Mayordomos y la silla del 2D sin atravesar ningún mueble.
2. **Tramo 2 — Recorrido lateral ("líneas rojas"):**
   - Ambos oficiales suben en paralelo hacia el Oriente por los pasillos interiores (por dentro de las bancas laterales y respetando la estación lateral izquierda y el Altar).
   - El recorrido lateral continúa en línea recta hasta el punto de quiebre superior (a la altura del extremo superior de la zona del Altar / inicio de la parte superior de las bancas).
3. **Tramo 3 — Quiebre en diagonal hacia el Triángulo:**
   - Al llegar al extremo del recorrido lateral, cada oficial gira y camina **en línea diagonal** directo hacia su coordenada final asignada en el Triángulo (en el área abierta entre el Altar y la estación del 1C), respetando fielmente la posición que le corresponde en [`triangulo.png`](../references/triangulo.png).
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
- **Anterior paso / Siguiente paso** para recorrer la ceremonia en ambos sentidos: primero el ingreso del Mariscal y de cada pareja, luego cada fila que se agacha o se levanta y finalmente los pasos 22–30. El avance manual pausa los temporizadores para que cada estado pueda revisarse.
- **Play / Pausa** debe poder reanudar o detener el avance automático desde cualquier paso con movimiento pendiente, incluidos la reverencia y los pasos 22–30; al completar el Paso 30 queda deshabilitado.
- **Control de velocidad**: `0.5x`, `1x`, `1.5x`, `2x`.
- **Toggle de guías visuales**: botón para mostrar/ocultar las rutas de ingreso y la silueta guía del Triángulo.
- **Indicador de paso**: mostrar `Paso: N` junto al botón de guías. En el ingreso, cada paso representa una llegada a puesto: primero el Mariscal y luego cada pareja. No se cuenta cada tramo de la ruta ni el avance de la fila. Durante la reverencia, se suma un paso por cada fila que se agacha o se levanta; luego, cada movimiento final corresponde a un paso (22–30).
- **Indicador de estado actual**: mostrar en pantalla qué pareja está ingresando (ej. *"Pareja 1 de N: MC y Capellán — Avanzando hacia el Triángulo"*), y un estado final claro cuando el Triángulo esté completo.

### 4. Reverencia al completar el Triángulo
- Cuando todos los oficiales estén en sus posiciones, el Mariscal (`Mcal`) y el Maestro Consejero (`MC`) se agachan al mismo tiempo, representados con menor opacidad.
- Cada tres segundos se agacha la siguiente fila: `1C`, `Cap` y `2C`; luego `1D`, `Pb`, `Esc` y `2D`; luego `1M`, `Ora`, `T`, `Hos` y `2M`; y finalmente los siete Preceptores.
- Tres segundos después de que la última fila se agache, todos se levantan en el mismo orden y con tres segundos entre filas, empezando otra vez por `Mcal` y `MC`.
- **Paso 22:** el `MC` avanza un poco hacia Oriente mientras el Mariscal recorre su trayectoria hasta quedar debajo del `MC`. No se muestran guías de colores para este movimiento.
- **Paso 23:** el `MC` y el Mariscal caminan juntos en línea recta hacia la esquina izquierda, manteniendo al Mariscal debajo del `MC`, y terminan en las posiciones de referencia (`MC`: `180,470`; `Mcal`: `180,506`). No se muestran guías de colores.
- **Paso 24:** ambos giran juntos un cuarto de vuelta alrededor del punto medio; el `MC` termina a la derecha y el Mariscal a la izquierda.
- **Paso 25:** avanzan en línea recta hasta la esquina superior izquierda del cuadrado del Altar, con el Mcal a la izquierda del MC.
- **Paso 26:** al llegar a la esquina superior izquierda (`180,260`), giran un cuarto de vuelta alrededor de ese punto: el Mcal queda arriba y el MC abajo, sin tapar la vela central.
- **Paso 27:** avanzan juntos hasta el centro del borde superior del cuadrado, manteniendo al Mcal arriba (`300,234`) y al MC abajo (`300,270`).
- **Paso 28:** antes de ir a sus sillas, ambos giran juntos alrededor del punto medio para que el Mcal quede a la izquierda del MC.
- Después del Paso 28, esperan un segundo.
- **Paso 29:** el `MC` y el Mariscal van simultáneamente en línea recta a sus sillas: el MC a la silla central con la cruz (`300,91`) y el Mcal a la silla superior derecha (`432,184`), donde antes se había colocado al MC.
- **Paso 30:** un segundo después del Paso 29, los oficiales avanzan a sus puestos. Si comparten un pasillo, mantienen separación y avanzan en fila. Los Preceptores forman dos filas: `1P` lidera por la derecha y `2P` y `3P` lo siguen; `7P` lidera por la izquierda y `6P`, `5P` y `4P` lo siguen. Cada Preceptor sube en línea recta y gira horizontalmente hacia su puesto al llegar a su altura, sin diagonales. Los destinos son: `1C` (`300,810`), `Cap` (`396,184`), `2C` (`552,482`), `1D` (`194,184`), `Pb` (`158,184`), `Esc` (`492,115`), `2D` (`526,820`), `1M` (`376,744`), `Ora` (`108,115`), `T` (`540,56`), `Hos` (`524,320`), `2M` (`224,744`), `1P` (`523,244`), `2P` (`523,394`), `3P` (`523,572`), `7P` (`77,244`), `6P` (`77,318`), `5P` (`77,394`) y `4P` (`77,572`).
- Añadir una silla sin escritorio en el puesto marcado para el Tesorero (`540,56`).
- La secuencia termina en el Paso 30.
- La secuencia se reinicia al reiniciar o retroceder la ceremonia.

---

## Criterios de Aceptación de la Fase 2
- [ ] Todos los oficiales aparecen inicialmente formados de 2 en 2 en la Bóveda fuera de la puerta del Occidente, en el orden exacto de [`boveda.png`](../references/boveda.png).
- [ ] La primera pareja en entrar son `MC` y `C` (Capellán) y la última son `4P` y `T` (Tesorero).
- [ ] Ninguna pareja empieza a entrar antes de que la pareja anterior haya llegado completamente a sus posiciones en el Triángulo.
- [ ] Después de cada ingreso, las parejas que esperan avanzan un puesto y la siguiente pareja entra desde la posición delantera de la Bóveda.
- [ ] Los recorridos pasan detrás del escritorio del 1C, suben por los pasillos interiores sin chocar con bancas, escritorios ni el Altar, y quiebran en diagonal hasta su puesto exacto según [`triangulo.png`](../references/triangulo.png).
- [ ] Las fichas del Triángulo final quedan alineadas, legibles y sin solaparse entre sí ni con el Altar o el 1C.
- [ ] Al completar el Triángulo, las filas se agachan en el orden establecido, con tres segundos entre cada fila.
- [ ] Tres segundos después de que todos estén agachados, las filas se levantan en el mismo orden, con tres segundos entre cada fila.
- [ ] En el Paso 22, el MC y el Mariscal llegan a sus posiciones indicadas sin mostrar guías de colores.
- [ ] En el Paso 23, ambos caminan juntos hacia la esquina izquierda.
- [ ] En el Paso 24, giran para que el Mariscal quede a la izquierda del MC.
- [ ] En el Paso 25, ambos avanzan en línea recta hasta la esquina superior izquierda del cuadrado del Altar.
- [ ] En el Paso 26, giran en esa esquina para que el Mcal quede arriba del MC, sin tapar la vela central.
- [ ] En el Paso 27, ambos llegan al centro del borde superior manteniendo al Mcal arriba (`300,234`) y al MC abajo (`300,270`).
- [ ] En el Paso 28, antes de ir a las sillas, giran para que el Mcal quede a la izquierda del MC.
- [ ] Después del Paso 28, esperan un segundo y llegan simultáneamente en línea recta a sus sillas: MC (`300,91`) y Mcal (`432,184`), ambos con el tamaño normal.
- [ ] En el Paso 30, los Preceptores avanzan en dos filas ordenadas por rutas ortogonales, sin diagonales, y cada uno gira hacia su puesto al llegar a su altura; todos los oficiales terminan en los puestos señalados sin superponerse.
- [ ] La secuencia termina al completar los movimientos marcados, en el Paso 30.
- [ ] Los controles de Play/Pausa, Reiniciar, Velocidad, Anterior paso, Siguiente paso y Toggle de guías recorren todos los estados hasta el Paso 30 sin desincronizar posiciones.
