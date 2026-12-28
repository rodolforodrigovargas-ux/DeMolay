# Fase 1: Plano Base de la Sala Capitular (SVG Vertical)

## Objetivo de la Fase 1
Construir y pulir únicamente la vista visual del Templo (Sala Capitular) en formato SVG vertical dentro de la aplicación (React + TypeScript + Vite).
Al hacer clic en **cualquiera de las ceremonias**, la interfaz debe abrir el espacio de trabajo mostrando este templo limpio como base.

> **Alcance estricto:** En esta fase **NO** se implementan recorridos, animaciones, formaciones ni oficiales en movimiento. Los archivos [`boveda.png`](../references/boveda.png) y [`triangulo.png`](../references/triangulo.png) se usarán recién en la Fase 2. El objetivo actual es lograr una réplica fiel, limpia y bien proporcionada del plano base, preparada por capas para las siguientes fases.

---

## Archivos de Referencia
- **Referencia visual obligatoria (objetivo de esta fase):** [`templo-sin-letras.webp`](../references/templo-sin-letras.webp)
- **Referencia auxiliar de distribución y nodos (solo consulta, NO renderizar letras):** [`templo-definitivo.png`](../references/templo-definitivo.png)
- **Reservados para Fase 2 (no implementar aún):** [`boveda.png`](../references/boveda.png) y [`triangulo.png`](../references/triangulo.png)

---

## Orientación y Geometría del Canvas
- **Disposición:** Vertical (retrato), centrada y responsiva dentro del contenedor de la ceremonia (manteniendo proporción fija mediante `viewBox`, sin deformarse en escritorio ni en móvil).
- **ViewBox sugerido:** `0 0 600 960` (proporción 5:8, ajustable ligeramente para calzar exacto con [`templo-sin-letras.webp`](../references/templo-sin-letras.webp)).
- **Orientación fija:**
  - **Parte superior (Norte de la pantalla):** Oriente (tarima y cabecera del templo).
  - **Parte inferior (Sur de la pantalla):** Occidente (puerta de ingreso centrada).
  - **Laterales:** Bancas y estaciones simétricas.

---

## Estética y Estilo Visual
- **Estilo:** Plano arquitectónico minimalista y elegante, trazos vectoriales nítidos y simetría geométrica estricta.
- **Paleta:** Monocromática de alto contraste (trazos oscuros/negros sobre fondo limpio, integrándose armónicamente con el tema de la app).
- **Esquinas:** Rectangulares a 90° en los muros exteriores (sin bordes redondeados en el perímetro del templo).
- **Plano limpio:** No dibujar letras de referencia, flechas ni etiquetas sobre el piso (fiel a [`templo-sin-letras.webp`](../references/templo-sin-letras.webp)).

---

## Inventario Arquitectónico (de Oriente a Occidente)

Cada elemento debe respetar la ubicación, escala y holgura mostradas en [`templo-sin-letras.webp`](../references/templo-sin-letras.webp):

1. **Muros Exteriores y Puerta (Occidente):**
   - Perímetro rectangular cerrado con doble trazo arquitectónico fino o muro limpio y uniforme.
   - **Puerta única centrada en el muro inferior (Occidente)** con abertura clara y marcas minimalistas de marco/umbral.

2. **Zona del Oriente (Parte superior):**
   - Tarima elevada centrada contra el muro superior con **3 escalones/bordes escalonados** visibles en los lados izquierdo, derecho y frontal.
   - Sobre la tarima: **3 sillas alineadas** contra el muro superior (la central ligeramente más prominente) y un **escritorio/pedestal rectangular** centrado frente a la silla principal.
   - A ambos costados superiores (izquierda y derecha, flanqueando la tarima): un **escritorio con silla** contra cada muro lateral, y una silla individual simétrica un poco más abajo antes de iniciar las bancas.

3. **Laterales (Bancas y Estación Lateral):**
   - **4 bancas rectangulares** del mismo tamaño y alineación estrictamente simétrica: 2 sobre el muro izquierdo (superior e inferior) y 2 sobre el muro derecho (superior e inferior).
   - En el espacio intermedio entre la banca superior e inferior del lado izquierdo: estación con **escritorio/pedestal y silla** orientada hacia el centro.

4. **Zona Central (Altar y 7 Velas):**
   - **Marco cuadrado del piso:** Contorno fijo, tenue y de tono neutro, de 240 × 240 unidades, centrado alrededor del Altar y las siete velas.
   - **Altar rectangular** centrado horizontalmente en el eje del templo, ubicado a la altura del pasillo central entre las bancas superiores e inferiores.
   - **7 velas** representadas como círculos pequeños y uniformes dispuestos en arco simétrico alrededor del borde superior (Oriente) del Altar.
   - **Área libre central-occidental:** Mantener un espacio amplio, limpio y despejado entre el Altar y la estación del Occidente (reservado para formaciones como [`triangulo.png`](../references/triangulo.png) en la Fase 2).

5. **Zona del Occidente (Parte inferior, frente a la puerta):**
   - **Estación central (1C):** Escritorio y silla centrados mirando hacia el Oriente, con **espacio libre suficiente detrás de la silla y frente a la puerta** (ver referencia de ubicación de A y B en [`templo-definitivo.png`](../references/templo-definitivo.png), sin dibujar las letras) para el despliegue futuro de dos columnas.
   - **Sillas de Mayordomos:** Dos sillas simétricas flanqueando el escritorio central (izquierda y derecha), ligeramente adelantadas tal como aparecen en [`templo-sin-letras.webp`](../references/templo-sin-letras.webp).
   - **Silla inferior derecha (2D):** Silla individual ubicada debajo de la banca inferior derecha, mirando hacia el interior.

---

## Arquitectura del SVG (Preparado para Fase 2)
Organizar el componente dedicado del templo (por ejemplo `src/components/TempleFloorPlan.tsx`) en grupos `<g>` semánticos y ordenados por profundidad para acoplar futuras animaciones sin rehacer el plano:

1. `<g id="layer-floor">` — Fondo del templo.
2. `<g id="layer-walls">` — Muros exteriores y puerta del Occidente.
3. `<g id="layer-dais-east">` — Tarima escalonada del Oriente.
4. `<g id="layer-furniture">` — Escritorios, sillas y las 4 bancas laterales.
5. `<g id="layer-altar">` — Altar central y las 7 velas.
6. `<g id="layer-guides" />` — Capa vacía reservada para rutas y nodos (Fase 2).
7. `<g id="layer-officers" />` — Capa vacía reservada para oficiales animados (Fase 2).

---

## Flujo de Navegación (UI)
- Al hacer clic en **cualquier ceremonia** de la aplicación, se debe abrir la vista de ceremonia mostrando inmediatamente `TempleFloorPlan` en orientación vertical (Oriente arriba, Occidente abajo).
- El templo debe verse centrado, nítido y responsivo sin recortarse, manteniendo los controles básicos de la vista (nombre de la ceremonia seleccionada y botón para volver).

---

## Criterios de Aceptación de la Fase 1
- [ ] Al hacer clic en cualquier ceremonia aparece el templo en vertical.
- [ ] Oriente está arriba y Occidente (con la puerta centrada) está abajo.
- [ ] La simetría y proporciones de muros, tarima, 4 bancas, altar con 7 velas y zona del Occidente replican fielmente [`templo-sin-letras.webp`](../references/templo-sin-letras.webp).
- [ ] Existe holgura clara entre la puerta del Occidente y la estación central (1C), y el área entre el Altar y el Occidente queda completamente despejada.
- [ ] No se renderiza ninguna letra ni marca sobre el piso.
- [ ] El SVG escala correctamente en escritorio y móvil sin desbordes.
