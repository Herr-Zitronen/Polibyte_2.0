# PoliByte · Especificación de diseño

Sitio del club **PoliByte · Club de la Carrera de Software** (ESPOCH, Riobamba).
Este documento es la fuente de verdad visual. Las páginas de `design/` son el prototipo de referencia: cuando este documento y el prototipo no coincidan, manda este documento.

---

## 1. Principios

1. **Vidrio granulado sobre el Chimborazo.** Los fondos son el nevado muy difuminado, casi irreconocible, detrás de un vidrio con grano y estrías. Nunca un color plano en las secciones azules principales.
2. **Líneas, cruces y píxeles.** La estructura se dibuja con líneas finas; donde dos líneas se cruzan hay una cruz (+). Las secciones se separan con franjas de píxeles.
3. **Una sola familia tipográfica.** JetBrains Mono para todo. Silkscreen solo para etiquetas pequeñas, números y detalles en pixel art.
4. **Movimiento que responde, no que distrae.** Nada se mueve solo salvo detalles mínimos (destellos en líneas). El resto responde al scroll o al cursor y se queda quieto cuando el usuario se queda quieto.
5. **Rendimiento antes que efecto.** Solo se animan `transform` y `opacity`. Nunca se anima un desenfoque.

---

## 2. Tokens

### 2.1 Color

| Token | Hex | Uso |
|---|---|---|
| `--pb-navy-950` | `#0D1438` | Pie de página |
| `--pb-navy-900` | `#0F1A4D` | Secciones oscuras (próximos eventos, destacados, directiva) |
| `--pb-ink` | `#13205A` | Texto y líneas sobre fondo claro |
| `--pb-blue-800` | `#1A2C78` | Fondo base del sitio |
| `--pb-blue-750` | `#1B2C78` | Borde inferior sólido de las portadas (une con la franja) |
| `--pb-blue-700` | `#22389C` | Borde superior sólido de secciones con imagen |
| `--pb-blue-500` | `#2D4FC4` | Cobalto |
| `--pb-paper` | `#ECEFF6` | Secciones claras |
| `--pb-white` | `#F2F4FA` | Texto sobre azul |
| `--pb-accent` | `#F2D27A` | Acento oro suave, único color de acento (escaso; ver reglas). Complementario del azul |
| `--pb-accent-strong` | `#7A5600` | El acento sobre fondos claros (el oro claro no contrasta sobre papel: 5.8:1 con el ocre) |
| `--pb-muted-light` | `#3A4677` | Texto secundario sobre claro |
| `--pb-muted-dark` | `#AEB6D3` | Texto secundario sobre oscuro |
| `--pb-code` | `#CFE3FF` | Binario y detalles de código |
| `--pb-wordmark` | `#252D4F` | Wordmark del pie (tono sobre tono, sólido) |
| `--pb-ghost` | `#D2D7E6` | Palabra "software" sobre papel |

Líneas sobre oscuro: `rgba(242,244,250,.25)` (separadores), `.45` (marcos), `.6`–`.7` (líneas principales).

**Reglas del acento oro:** solo en el indicador de píxel (un comecocos de 7×7 cuyo gesto cuenta el estado del evento: mastica = próximo, boca abierta = por confirmar, boca cerrada = realizado), la etiqueta "Próximo", el número grande del detalle de evento, la celda actual del progreso, los cargos de la directiva, la línea activa del menú lateral sobre secciones oscuras y el núcleo del isotipo al pasar el mouse. Nunca en botones ni textos largos. Nunca como color de texto sobre papel.

### 2.2 Tipografía

| Familia | Pesos | Uso |
|---|---|---|
| JetBrains Mono | 300–800 (variable, sin cursiva) | Todo el texto |
| Silkscreen | 400, 700 | Etiquetas pequeñas, fechas en listas, números grandes (cuenta regresiva, cifras, 404), binario |
| Instrument Sans | 600, **solo las letras de "PoliByte"** (`src/assets/fonts/instrument-sans-polibyte.woff2`, 1,3 KB) | Wordmark del pie |

Escala principal:

| Rol | Tamaño | Peso | Tracking | Interlineado |
|---|---|---|---|---|
| Titular portada | `clamp(40px, 6.2vw, 96px)` (34px en ≤820) | 700 | −0.06em | 1 |
| Titular de página | `clamp(46px, 8vw, 128px)` | 800 | −0.075em | 0.94 |
| Título de sección | `clamp(44px, 7vw, 112px)` | 800 | −0.075em | 0.95 |
| Frase destacada | `clamp(26px, 3.4vw, 50px)` | 500 | −0.05em | 1.08 |
| Nombre en lista | `clamp(20px, 2.2vw, 30px)` | 700 | −0.05em | 1.1 |
| Cuerpo | 15–18px | 400 | 0 | 1.6–1.7 |
| Etiqueta (Silkscreen) | 12–15px | 400 | 0 | 1 |

Prohibido: cursiva en titulares; MAYÚSCULAS manuales (Silkscreen ya es de caja alta visual).

### 2.3 Espaciado y layout

- Contenedor: `max-width: 1320px`, padding lateral 32px (16px en ≤820).
- Ritmo vertical de sección: 112–120px arriba/abajo (96px en celular).
- Puntos de quiebre: **1200** (filas de eventos compactas), **1180** (se oculta el chip de la barra), **960** (columnas se apilan, la columna fija deja de serlo, se ocultan cruces que dependen de columnas), **820** (barra móvil, menú en hoja), **520** (botones pueden partir texto, se oculta la línea entre etiquetas), **480** (se oculta el subtítulo del logo), **380** (la directiva pasa a una columna).
- Regla: un layout de dos columnas **nunca** se parte en filas por falta de espacio; se apila solo en un punto de quiebre explícito (lección aprendida con el calendario).

---

## 3. Componentes

### 3.1 Botones (solo dos)

- **Radios:** controles sueltos `--pb-r-control` (8px). La tarjeta no tiene radio: sus esquinas son escalonadas (§3.5). Dentro de una tarjeta, chips y botones son cuadrados. Líneas y cruces siguen rectas.
- **Tarjeta** (`Card.astro`): ver §3.5. Es el único contenedor de tarjeta del sitio.
- **Primario** (`.pb-b1`): marco de 1px `rgba(242,244,250,.7)`, radio 8px (`--pb-r-control`), padding 4px; dentro, caja blanca `#FFFFFF` con texto `#1A2C78`, radio 3px (concéntrico: 8 − 1 − 4), padding 14px 22px, 15px/500. Hover: la caja sube 2px.
- **Secundario** (`.pb-b2`): contorno de 1px, radio 8px, padding 18px 26px (misma altura total que el primario). Hover: fondo blanco, texto azul.
- Tamaño pequeño `.sm` para barra y listas.
- Icono opcional antes del texto (`slot="icon"` de `Button.astro`, decorativo con `aria-hidden`): la terminal 18×18 de "Ver eventos" en la portada y la marca de GitHub de la vitrina (`GitHubIcon.astro`, 1.2em: 18 px en tamaño normal, 16,8 px en `.sm`; `currentColor`).
- Títulos de sección pequeños (Próximos eventos, Directiva, Proyectos destacados) llevan delante el chip de 34×34 (`SectionChip.astro`, trazo 1.4 px del color del texto).
- Sobre fondo claro (`.pb-on-light`) se invierten: caja `#13205A` con texto blanco; contorno `rgba(19,32,90,.6)`.
- Nunca se estiran a ancho completo en escritorio. Nunca parten su texto salvo en ≤520px.

### 3.2 Etiquetas

- **Etiqueta** (`.pb-tag`): borde 1px, sin radio. Variante **píldora** (`.pill`) con radio 999px.
- **Par conectado**: etiqueta + línea de 28px + píldora (p. ej. `Competencia —— Microsoft`). En ≤520 la línea desaparece.
- **Estado** (`.pb-st`): píldora con la medida del botón secundario (15px, relleno 18×26, ancho mínimo 136px), texto **siempre centrado**; el punto (si hay) va fijo a 14px del borde izquierdo y no empuja el texto. Estados: `Próximo` (fondo oro, texto `#0E1A4A`, sin punto), `Realizado` (contorno sólido), `Por confirmar` (contorno punteado).

### 3.3 Tipos de evento

- Solo dos tipos: **Del club** (eventos propios abiertos a la facultad) y **Competencia** (de otras universidades o internacionales).
- Las **alianzas no son categoría**: el aliado es un dato del evento (`Del club · con IEEE CS`).
- Línea de tipo: `{tipo} · {organizador o "con {aliado}"}`.

### 3.4 Cruces y líneas vivas

- Cruz: 25×25px, trazos de 1px, centrada en la intersección. Solo donde hay una intersección real.
- Línea viva: un destello blanco (18% del largo) recorre la línea cada 9s. Se usa en líneas importantes: bajo el título de "Próximos eventos", borde superior de listas, línea vertical del calendario, años del archivo.

### 3.5 Tarjeta E (`Card`)

Próximo evento, datos clave, inscripción, formulario de ingreso, cuadro "Únete" y tarjetas de la directiva.
- Va **sobre** el grano de página (`z-index: 11`, bajo la barra z 20) para que el ruido fijo no se deslice sobre ella al hacer scroll. Las secciones `.pb-glass` con tarjetas no crean contexto de apilamiento (`:has(.pb-card)`).
- Padding propio con `size`: `l` 28px (proyecto destacado, Qué hacemos), `m` 24px (por defecto: miembro, proyecto en tarjeta), `s` 20px, `flush` 0 (el contenido trae el suyo). Tokens `--pb-card-pad-l/m/s`. **Nada va pegado al borde**: la tarjeta pone el padding y la imagen o ventana de captura queda inset con su propio borde de 2px y recorte de 4px (concéntrico con los 8px de la tarjeta). Foto y texto de una tarjeta comparten el mismo inset.
- **Forma:** borde de 2px (`--pb-card-edge`), hoja opaca (`--pb-card-fill`), esquinas escalonadas de 8px con `clip-path` y **sombra sólida** a un paso (`::after` en L, `--pb-card-cast`), todo dentro de una sola silueta. Sin radios ni filtros. En zona clara: hoja blanca, borde y sombra de tinta.
- **Elevada o plana:** la tarjeta suelta se eleva (con sombra). En listas de tarjetas iguales (`flat`: Qué hacemos, filas de eventos, pasos, calendario) va a media escala (esquinas y sombra de 4px) y solo la activa o seleccionada se eleva (`:has(.sel)`, el último paso). La sombra necesita 8px libres (4px en lista) a la derecha y abajo.
- **Botón que abre el formulario externo** (`.pb-b1.pix`): mismo sello, esquinas de 4px y sombra de 4px.
- Sin dibujo del borde, sin pulso, sin luz que siga al cursor y sin nodos. Los marcos de lista y vitrina usan **cruces** en las esquinas; la tarjeta se reconoce por su sombra y sus esquinas escalonadas.

### 3.6 Filas de eventos

La fila seleccionada es un poco más clara, con brillo superior de 1px y sin barra en el borde. Sin luz que siga al cursor.

### 3.7 Franja de píxeles (divisor de secciones)

- Un **único SVG** por franja (`viewBox 0 0 36 4`, `preserveAspectRatio="none"`, `aspect-ratio: 36/4`), con **exactamente dos colores**: el de la sección de arriba y el de abajo.
- 36 columnas × 4 filas; probabilidad de celda del color inferior por fila: `[0.07, 0.30, 0.62, 0.90]`; las corridas horizontales se fusionan en un solo rectángulo y se solapan 0.04 unidades para evitar costuras.
- Generador pseudoaleatorio con semilla fija (mulberry32) para que el patrón sea estable.
- Las secciones vecinas deben terminar en un **color sólido** exactamente igual al de la franja (las portadas con imagen tienen un degradado a sólido en su borde).
- Variante "palabra detrás": en *Qué hacemos*, la franja vive dentro de la sección con su color superior **transparente**, y la palabra "software" queda detrás de los píxeles azules.

### 3.8 Fondos

- Capas, de atrás hacia adelante: imagen del nevado (lejos) → niebla (cerca) → brillo (`.pb-sheen`) → vidrio acanalado (`.pb-reed`) → degradado a sólido en los bordes. Encima de todo, el grano de página.
- **Una sola capa de grano por página** (`.pb-grain--page` en `Base.astro`): `position: fixed`, opacidad 0.55, `z-index` 10 (sobre el contenido, bajo la barra). Queda quieta respecto a la ventana, como grano de película, y no se rasteriza al hacer scroll (F12: antes había ~15 capas, una por sección y franja, y eran de lo más caro del scroll). Nunca dos granos superpuestos (forman rectángulos visibles); la única excepción es el menú móvil, que vive en la top layer. **En táctil** (`(hover: none), (pointer: coarse)`) va `position: absolute` sobre todo el documento y se desplaza con él: en Safari 26 un elemento fijo pegado al borde inferior vuelve sólida la píldora de la barra en vez de difuminar la página (2026-12-10). Ahí no lleva `view-transition-name`.
- Paralaje: cada capa sobresale solo lo que exige su recorrido (portada: lejos 170 px arriba, cerca 110 px abajo; secciones: ±90/±70 px). En ≤820 px solo se mueve el paralaje de las portadas.
- Imágenes en `assets/backgrounds/` (8–12 KB cada una; la niebla con transparencia: original de 36 KB en `assets/`, y en `src/assets/` a 640 px y 14 KB).

- **Fondos de sección sin manchas de luz** (`global.css`): nunca un `radial-gradient` grande de fondo. Se usan dos piezas planas y estáticas dentro de un contenedor `overflow: clip`: `.pb-stair` (escalera de píxeles, ocho peldaños que suben al borde derecho; Próximos eventos, directiva, detalle del evento) y `.pb-dotfield` (puntos finos del titular; por defecto a los dos lados, `--right` y `--left` a un solo lado; en tinta sobre papel). Calendario (claro), vitrina, directiva y detalle lo llevan para dar profundidad. Hero y vidrio mantienen su bruma.

### 3.9 Barra superior

**Zonas seguras (iPhone, 2026-12-10).** `viewport-fit=cover`. La fila de la barra suma `env(safe-area-inset-top)` a su padding superior (16 px; 12 px en celular) y el desenfoque crece lo mismo, así que llega detrás de la hora sin ningún fondo nuevo. El menú móvil respeta la isla arriba y el indicador abajo. El pie suma `env(safe-area-inset-bottom)` (más 24 px solo en táctil). Los márgenes laterales usan `--pb-gutter-l/-r` (`max(--pb-gutter, inset)`) para no quedar bajo la muesca en horizontal. En escritorio y en casi todo Android, `env()` vale 0: nada cambia.

**Menú de líneas lateral** (`SectionNav.astro`, 2026-12-10). Solo barras, sin texto, en el borde izquierdo (24 px) y centrado en vertical, una por cada `section[id][data-nav]` de la página (el nombre va en `data-nav` y en el `aria-label` del enlace). Línea de 2 px y 28 px, una cada 24 px (zona clicable mínima de WCAG 2.2): inactiva escalada a 16 px (`scaleX`) con opacidad 0.3; activa a 28 px con opacidad 1, en oro sobre secciones oscuras y tinta sobre claras; 300 ms ease-out. La activa la marca un IntersectionObserver con la franja central (`-45% 0px -45% 0px`). Los enlaces son anclas normales (Lenis las suaviza). Solo desde 1400 px, donde hay margen libre a la izquierda del contenido; con menos de dos secciones no se muestra.

- Fija arriba, de lado a lado, altura 0 en el flujo (no empuja la página).
- Tres columnas: marca | club · eventos · equipo (centrado siempre) | unirme (botón primario pequeño). Sin numeración ni flechas; enlaces de 16 px / 600 (WOR-200).
- **Marca** (F17): escudo de la ESPOCH │ isotipo de PoliByte + nombre. El escudo (`src/assets/brand/espoch-shield.svg`, solo escudo y libro, sin la palabra) mide lo mismo que el isotipo (33 px de alto), usa `currentColor` y es solo identidad: no es enlace (`role="img"`, `aria-label="ESPOCH"`). Los separa una línea de 1 px × 28 px en `currentColor` al 35 % (blanca sobre azul, tinta sobre papel) con 14 px a cada lado (10 px en ≤ 380). El enlace a Inicio sigue en el bloque de PoliByte.
- Entrada: los tres enlaces y "unirme" bajan 8 px y aparecen escalonados (0.30 / 0.38 / 0.46 / 0.54 s), después de que arranque el titular. Al llegar por una transición de vista no se repite (la barra ya estaba en pantalla).
- Solo en Inicio, al pasar el panel del próximo evento aparece un **chip** a la izquierda de "unirme" (barrido desde la derecha con `scaleX` + opacidad, y dígitos que suben por su ranura). El prototipo usaba una máscara animada (`clip-path`); se cambió porque no va al compositor. Oculto en ≤1180.
- **Blur progresivo**: una capa de 8px con máscara progresiva, 92px de alto, y un tinte. Se apaga solo con la página arriba del todo (primeros 60 px, un centinela con `IntersectionObserver`), donde bajo la barra solo hay el nevado difuminado; en cuanto se hace scroll vuelve a encenderse, porque los titulares de las portadas pasan bajo la barra y sin desenfoque no se lee. Se apaga con `opacity: 0`, nunca con `visibility`/`display`: la capa existe siempre y no se crea ni destruye al cruzar el final de la portada. F8 probó quitar el blur y se revirtió: se queda así. Sobre secciones claras el tinte y el texto cambian a tema claro (botón invertido).
- **Importante:** ningún ancestro del blur puede tener `view-transition-name` (lo convierte en "backdrop root" y el blur deja de verse). El nombre de transición va en la fila de contenido, no en el contenedor.
- Celular (≤820): logo + "unirme" + botón de menú; el menú abre una hoja a pantalla completa con fondo opaco y liso como las tarjetas, `--pb-navy-900`, sin grano (decisión de Joel, 2026-12-10: en Safari 26 la píldora de la barra toma el color de la hoja fija; translúcida y con grano no coincidía y se veía un recuadro) y sin `backdrop-filter` (F13: la hoja tapa toda la pantalla y el desenfoque casi no se veía) y links grandes numerados (01 club · 02 eventos · 03 equipo) que suben escalonados (0.05 / 0.10 / 0.15 s). "Unirme" no se repite en la lista: va en el botón "Quiero unirme" de la hoja.

### 3.10 Pie de página

- Fondo `#0D1438`. Línea `© {periodo} PoliByte · Club de la Carrera de Software`, ESPOCH debajo y, debajo de ESPOCH, el crédito de la foto en 12 px (`Foto del Chimborazo: Go593 · CC BY-SA 4.0`, ver `CREDITS.md`); enlaces a la derecha (Correo · Instagram · GitHub).
- Periodo y enlaces salen de `src/content/site.json` (`period`, `links`): un enlace vacío no se muestra y, sin ninguno, no se pinta el bloque. Las redes abren en otra pestaña; el correo es `mailto:`.
- Wordmark grande en tono sólido `#252D4F` (no transparente: la "y" y la "t" se solapan en el logo y la transparencia marcaría el cruce). Al pasar el mouse, una "linterna" ilumina las letras con un degradado crema `#FFF1C9` → oro `#F2D27A`, en una capa sólida cuya opacidad (0.75) se aplica al grupo.

### 3.11 Isotipo

En la barra y en la hoja del menú móvil va precedido del escudo de la ESPOCH (§3.9). El escudo no se anima.

Animado por piezas (bits, llaves, núcleo), con pasos secos (`steps`):
- **Carga:** los bits caen, las llaves entran desde los lados y el núcleo parpadea.
- **Hover:** las llaves se abren, los bits saltan y el núcleo se pone oro.
- Sin rotar el logo completo.

---

## 4. Movimiento

| Efecto | Disparador | Técnica |
|---|---|---|
| Titular: letras suben por ranura + decodificación con glifos `01<>/{}[]#_=+*;` | Carga | máscara por palabra + **carrete de glifos** encima de cada letra que gira con `transform` + `steps()` (CSS, sin JS por cuadro). El texto real nunca se reescribe (WOR-101); la sombra grande es una copia que aparece por opacidad al terminar |
| Líneas de portada se dibujan, destello recorre, nodos parpadean | Carga / tiempo | `transform: scaleX` y brillo con `transform`; pausa fuera de pantalla |
| Marco de portada se abre en 4 y el titular se aleja | Scroll | `animation-timeline: scroll(root)`: 7 animaciones (titular + 6 grupos). Las líneas verticales cortas del centro viven dentro del grupo con el que viajan (`.pb-cvl`), sin animación propia. Los 6 grupos no se funden en un contenedor por lado: cada uno se mueve distinto (−22vw/−160px, −26vw/0, −12vw + opacidad), así que cada hijo seguiría necesitando su animación y el contenedor sumaría una más |
| Paralaje nevado/niebla | Scroll | `scroll(root)` en portadas, `view()` en secciones |
| Titular: hover por letra | Cursor (solo con hover, tras el decodificado) | la letra sube 2 px y una copia clara `#CFE3FF` aparece por opacidad (F10). El prototipo cambiaba `font-weight` a 300: se descartó porque recalcula el ancho de la palabra y repinta. Tiempos de entrada: los rápidos actuales (LCP), no los del prototipo |
| Vidrio acanalado y líneas siguen al cursor | Cursor | un solo listener + rAF, `transform` directo, solo en elementos visibles. Líneas del hero ±8/±6 px (`lineOffset`, transición 0.9 s); vidrio ±3.5 px en X (`reedOffset`, 1.1 s). Sin `will-change`: el `translate3d` en línea ya mantiene la capa |
| Barra y menú móvil entran escalonados | Carga / abrir | `opacity` + `translateY`, `animation-fill-mode: backwards` (visibles por defecto) |
| Cubo iso del calendario gira | Scroll | línea de tiempo `--pb-cal` de `.pb-calgrid` (`view-timeline-name`), rango `cover 0% → 100%`; `rotateY` de −62° a −12°, pose media (−37°) sin soporte o con movimiento reducido |
| Comecocos del indicador mastica solo si el evento es próximo (tres cuadros que alternan con `opacity` en `steps(1)`, se pausa fuera de pantalla y queda abierto y quieto con movimiento reducido); celdas de progreso se llenan; los 8 bits se teclean | Entrada del panel (`.is-in`) | `scaleY` con `steps(2)` escalonado 15 ms por celda; bits con opacidad + `translateY`, 80 ms entre bits; sin otro bucle infinito que el del comecocos |
| "soft" + "ware" se unen | Scroll | `view()`, rango `cover 0% → 40%` |
| Apariciones de bloques (`data-reveal`, `data-reveal="fade"`) | Entrada en pantalla, una sola vez | Un IntersectionObserver en `fx.ts` pone `.is-shown`; sube 24 px en 0.6 s; los que entran juntos se escalonan 75 ms (tope 6 pasos, `src/lib/reveal.ts`). Solo ocultos con JS (`pb-js`); si el script no corre, se muestran a los 4 s |
| Scroll con inercia | Rueda | **Lenis** en escritorio (no se carga en táctiles ni con movimiento reducido: ahí el scroll es nativo); se pausa al salir de la página. Su rAF solo corre mientras hay movimiento (`createOnDemandLoop`). Lenis también suaviza los saltos a anclas: `global.css` no pone `scroll-behavior: smooth` |

Curvas: `cubic-bezier(.16,1,.3,1)` (entrada suave), `cubic-bezier(.7,0,.2,1)` (trazos). Pixel art: `steps()`.

**Reglas aprendidas:**
- Contenedores con animaciones de scroll: usar `overflow: clip` (o `overflow-x: clip`), **nunca** `overflow: hidden`. `hidden` crea un contenedor de scroll y congela las animaciones `view()`.
- `overflow: clip` no aísla márgenes: toda sección debe ser `display: flow-root`.
- El bloque de `prefers-reduced-motion` debe ir **al final** del CSS de cada página; si no, los estilos de la página vuelven a ocultar lo que debía mostrarse.
- Fuera de Chrome/Edge (y Safari reciente), las animaciones de scroll no existen: el estado por defecto de cada elemento debe ser su estado final visible.
- **Lenis vuelve, con su coste a la vista** (perf/fluidez-real). Mientras Lenis mueve el scroll con JS, las animaciones `scroll()`/`view()` dependen del hilo principal y cualquier trabajo de JS se nota como tirón. Mitigación: su rAF solo corre en movimiento (en reposo no hay ningún cuadro forzado), no se carga en táctiles ni con movimiento reducido, y nada más hace trabajo por cuadro durante el scroll. Ningún otro script mueve el scroll.
- Un elemento dentro de una columna `sticky` no debe usar su propia `view()`: mientras está pegado su progreso no avanza. Usa la línea de tiempo con nombre de un ancestro que sí cruce la pantalla (`view-timeline-name`), como el cubo iso con `--pb-cal` de `.pb-calgrid`.

**Portada en celular (≤ 820 px):** la caja del titular define su alto y el marco de líneas la rodea (margen de 168 px arriba y abajo); nunca hay texto encima de una línea. La altura usa `lvh` para llegar al borde de la pantalla bajo la barra flotante de Safari.

### 4.0 Pantalla de entrada (solo Inicio)

Tapa el primer segundo, cuando el navegador decodifica el nevado, carga las fuentes y crea las capas de la portada (quien hacía scroll en ese momento notaba el peor tirón). No arregla el scroll: solo cubre el calentamiento.

- **Dibujo**: fondo `#0F1A4D`; el isotipo se ensambla en una rejilla de 9 × 12 píxeles (los bits caen, las llaves entran por los lados, el núcleo parpadea en oro) y debajo se teclean los 8 bits `01010000` (la «P» en ASCII). Sale hacia arriba con el borde de la franja de píxeles (§3.7). Todo con `steps()`, solo `transform` y `opacity`.
- **Duración**: 1.2–1.8 s en total. Espera a fuentes y carga con un mínimo de 0.8 s y un tope de 1.4 s, más 0.4 s de salida (`src/lib/intro.ts`).
- **Una vez por visita** (`sessionStorage`; cualquier página la da por vista). No aparece con movimiento reducido, en páginas pre-renderizadas ni en navegadores automatizados (salvo `?intro`, para su prueba). Se salta con un clic o una tecla.
- **Sin red**: CSS y script en línea, sin imágenes. Queda bajo el grano fijo de la página (no pinta el suyo); la barra espera oculta y entra al terminar.
- **En táctil no es fija** (`position: absolute` sobre el documento, `top: 0`, alto `100lvh`): una capa fija que toca el borde inferior vuelve sólida la píldora de Safari 26 (2026-12-10).
- **LCP**: debajo, el titular está pintado en su sitio desde el primer cuadro; su decodificado y el resto de la entrada de la portada arrancan cuando la pantalla se retira (`pb:intro-done`).
- Al retirarse se elimina del DOM: no queda ninguna capa viva.

### 4.1 Transiciones entre páginas

View Transitions API nativa (`@view-transition { navigation: auto; }`), sin JS:
- **A. Oscurecido** (decisión de Joel, 2026-12-10): la página vieja baja al azul marino `--pb-navy-950` en 400 ms (ease-in), se queda 100 ms y la nueva sube en 700 ms con `cubic-bezier(.22,1,.36,1)` (1.2 s en total). El azul es el fondo de `::view-transition`. **En táctil** (`(hover: none), (pointer: coarse)`) no hay transición entre páginas (`@view-transition { navigation: none; }`): la capa de la transición y sus capturas son fijas a pantalla completa y tocan el borde inferior, lo que dejaba sólida la píldora de Safari 26 al llegar con un clic; quitarle solo el fondo no bastó (2026-12-10). En su lugar, el mismo oscurecido se hace con una capa del documento, no fija (`body::before`, `scripts/page-fade.ts`). Cubre desde una pantalla por encima de la vista hasta el final del documento, sin alto fijo: con `100lvh` quedaba una franja sin cubrir abajo en iOS 26, porque la página sigue tras la barra flotante. Va sobre el grano y las tarjetas y bajo la barra. Al tocar un enlace interno, la vieja baja en 400 ms y se navega a los 500 ms. La nueva llega tapada desde el primer pintado (marca en `sessionStorage` que lee el `<head>`), espera 100 ms y sube en 700 ms. Al volver atrás (bfcache) se destapa. La barra queda quieta encima (`pb-header`), el subrayado del menú se desliza al link nuevo (`pb-navcur`) y el grano de página tiene su propio nombre y no se funde. Mientras la página nueva está tapada, sus animaciones de entrada esperan (`pb-vt-wait`).
- **B.** El nombre del evento viaja de la lista/panel al título de su página de detalle (`view-transition-name: pb-evtitle`, **único por página**), durante los 1.2 s de la transición.
- Con movimiento reducido: sin animación ni fondo azul (cambio instantáneo).
- Las páginas pre-renderizadas (reglas de especulación) no corren sus animaciones de entrada hasta mostrarse.

---

## 5. Páginas

| Página | Archivo de referencia | Secciones |
|---|---|---|
| Inicio | `Main.dc.html` | Portada · Próximo evento (panel) · Qué hacemos + "software" · Próximos eventos (4, sin filtros) · Únete |
| Eventos | `Eventos.dc.html` | Último evento concluido · Proyectos destacados (**solo si la vitrina está publicada**) · Calendario (filtros Todos / Del club / Competencias) · Archivo por año |
| Detalle de evento | `EventoDetalle.dc.html` | Portada con ruta, tipo, título, cuenta regresiva · Sobre el evento + datos clave · Cronograma · Inscripción |
| Equipo | `Equipo.dc.html` | Portada · Directiva (3 + 2, mismo tamaño; foto cuadrada, cargo, nombre, Instagram/LinkedIn/GitHub como enlaces simples) · Tutor responsable |
| Unirme | `Unirme.dc.html` | Portada + panel con botón a Microsoft Forms (abre en otra pestaña) · Tres pasos: formulario → grupo → primera reunión presencial |
| 404 | `NoEncontrado.dc.html` | "404" en pixel art + `110010100` + volver |
| Marca | `Compartir.dc.html`, `Favicon.dc.html` | Imagen OG 1200×630 · favicon |

**Títulos de pestaña** (F11, decisión de Joel): «Sección · PoliByte», de lo específico a lo general, para que en una pestaña estrecha se lea primero dónde estás. Inicio: «PoliByte · Club de la Carrera de Software». Detalle: «Imagine Cup · Eventos · PoliByte». 404: «Página no encontrada · PoliByte». Se generan con `pageTitle()` (`src/lib/page-title.ts`) y alimentan también `og:title`. El prototipo usa «PoliByte · Sección»: aquí manda este documento.

### 5.1 Panel del próximo evento (Inicio)

Dos columnas: izquierda (etiqueta, nombre, par de etiquetas, fecha/lugar/modalidad, texto de inscripciones, botones lado a lado); derecha centrada (días : horas en Silkscreen grande, binario de 8 bits de los días, "Days in code: N"). Debajo, barra de 40 celdas que se llena en una ventana de 60 días antes del evento (celda actual en oro).

### 5.2 Vitrina de proyectos

- Por evento, campo `showcase: "hidden" | "published"`. Solo con `published` aparecen la sección *Proyectos destacados* en Eventos, el botón "Ver proyectos" en el archivo y el botón principal "Ver proyectos destacados" en la portada de Eventos (si no, "Ver calendario").
- Por proyecto, `featured: boolean`. El primero destacado va en el panel grande (con conmutador Escritorio/Móvil); los dos siguientes en tarjetas; el resto en filas.
- Nunca se muestra una vitrina vacía o a medias:
  - 1 destacado: solo el panel grande. 2 destacados: panel + una tarjeta horizontal a ancho completo (se apila en ≤960). 3 o más: panel + 2 tarjetas + filas.
  - Botones por proyecto (`ProjectActions.astro`): "Ver demo" (primario, `demoUrl`) y "GitHub" con icono (secundario, `repoUrl`). Cada uno aparece solo si su dato existe.
  - Sin `demoUrl` ni `repoUrl` no hay fila de botones; sin `demoUrl` la barra del navegador dice "sin demo pública". Sin integrantes ni stack no se pinta la píldora ni la lista.
- En Eventos se muestra la vitrina del **evento concluido más reciente que la tenga** (un taller posterior al hackathon no la apaga). Si ningún evento tiene vitrina, la sección no existe y el botón del resumen dice "Ver calendario".
- Cada evento con vitrina publicada muestra sus proyectos en su página de detalle (`#proyectos`), y "Ver proyectos" del archivo lleva ahí.
- Un evento `published` sin ningún destacado avisa en el build.

### 5.3 Estados vacíos

- Calendario sin próximos: sin pestañas de filtro, "Estamos preparando los próximos eventos" y botón secundario a Unirme. El mensaje de filtro vacío solo remite al archivo si hay archivo.
- Inicio sin próximos: "Qué hacemos" empalma directamente con el cierre. Si todos los próximos son "por confirmar", el CTA invita a unirse en vez de inscribirse.
- Equipo sin directiva: la sección no se pinta. Detalle sin cuerpo Markdown: sin bloque de texto vacío.
- "Pasado" o "próximo" se decide al construir: `rebuild.yml` reconstruye producción a diario.

---

### 5.4 Celular

- `:hover` solo dentro de `@media (hover: hover)`: en táctil se quedaría pegado tras tocar.
- Áreas táctiles de al menos 44 px con puntero grueso (botones pequeños, pestañas, enlaces sociales y del pie).
- Portada de Inicio: altura `clamp(700px, 100svh − 64px, 860px)`.
- Directiva: 2 por fila (si queda una sola en la última fila, va centrada) hasta 380 px; una columna solo por debajo. Con cursor, 3 por fila; la fila incompleta se centra. Desde 2026–2027 son 6 cargos (con Webmaster y Dirección creativa): filas completas.
- Las fotos de la directiva declaran `sizes` según esa grilla (`(max-width: 379px) 100vw, (max-width: 960px) 50vw, 360px`): con `100vw` hasta 520 px el celular descargaba la de 720 px para una tarjeta de ~190 px (unos 440 KB en `/equipo/`) y el LCP de Lighthouse se volvía inestable. Si cambia la grilla de `team.css`, cambia `sizes`.
- Ninguna página desborda a lo ancho a 390 px (prueba E2E por página).

## 6. Accesibilidad

- Contraste AA en todo el texto (el oro claro nunca como texto sobre papel).
- Foco visible: `outline: 2px solid currentColor; outline-offset: 4px`.
- Titulares animados por letra: el `h1` lleva `aria-label` con el texto completo y las letras `aria-hidden`.
- Cuenta regresiva: `role="timer"` con `aria-label` legible ("Faltan 27 días y 20 horas").
- Filtros: `role="group"` + `aria-pressed`. Detalle de evento seleccionado: `aria-live="polite"`.
- Menú móvil: `role="dialog"`, `aria-modal`, `aria-expanded` en el botón.
- Decoración (líneas, cruces, píxeles, grano, palabra "software", wordmark) con `aria-hidden`.
- Verificación (L1): axe (WCAG 2.2 AA) en todas las rutas públicas a 1440/1000/390 y con el menú abierto; con teclado el foco se ve siempre y el Tab sigue el orden del documento, sin `tabindex` positivo (`e2e/a11y.spec.ts`).

## 7. Rendimiento

- Presupuesto: LCP < 2.2s (temporal, WOR-101; objetivo original 2.0s), CLS < 0.05, INP < 200ms, JS de la página < 20 KB (sin contar Lenis).
- Lenis (escritorio) se carga en tiempo ocioso tras `load` y su rAF solo corre en movimiento (§4). En táctil y con movimiento reducido el scroll es nativo.
- Fondos estáticos (WebP 8–14 KB), grano en mosaico (21 KB). La niebla va a 640 px con la transparencia sin pérdida: es difusa y, compuesta sobre el nevado, difiere de la original en menos de 2 niveles de 255. No bajar la calidad de su transparencia: aparecen bandas en el degradado.
- Blur solo en la barra (1 capa). El menú móvil usa fondo sólido (F13). Nunca se anima `filter` ni `backdrop-filter`.
- Grano: una sola capa fija por página (§3.8).
- Sin `content-visibility: auto` (perf/fluidez-real): el navegador dejaba de dibujar la sección al salir de pantalla y la volvía a maquetar, pintar y rasterizar al regresar (hueco en blanco y un cuadro largo en cada pasada). El sitio es corto: maquetarlo todo una vez sale más barato.
- Animaciones infinitas pausadas fuera de pantalla (IntersectionObserver). El hero, a más de medio viewport de distancia, solo pausa barridos y nodos: **no se oculta** (con `visibility` las líneas aparecían tarde al volver rápido) y **no suelta** sus animaciones de scroll (recrearlas al volver era un tirón).
- Las animaciones de entrada con `forwards` del hero (líneas, letras, subtítulo) se sueltan al terminar (`data-drawn` en `.pb-hero`, lo pone `decode.ts` en el `animationend` del subtítulo, con respaldo a los 3 s): misma imagen, sin capas vivas durante el scroll.
- Ningún `will-change` ligado a `:hover`: crea y destruye capas mientras el contenido pasa bajo el cursor.
- Reglas de especulación con `eagerness: 'conservative'`: la página siguiente se pre-renderiza al pulsar, no al dejar el cursor sobre un enlace (eso robaba CPU y GPU en mitad del scroll).
- Además, `prefetch` con `eagerness: 'moderate'`: al dejar el cursor sobre un enlace interno solo se descarga su HTML (sin renderizar, sin coste de CPU ni GPU). Al pulsar, el prerender ya lo tiene.
- La medición de `perf-diag.yml` corre en Actions, que rasteriza por software (sin GPU): sirve para comparar variantes entre sí, no para predecir un PC con gráfica. Para eso está el panel `?diag` (`docs/SESSIONS.md`).
- Fuentes: `display=swap`; Instrument Sans subconjunto a "PoliByte"; JetBrains Mono (latín) precargada, con un respaldo local de métricas ajustadas para que el titular no salte.
- JetBrains Mono se declara solo en latín y latín extendido (`Fonts.astro`). Ninguna fuente se incrusta en el HTML en base64 (`assetsInlineLimit` en `astro.config.mjs`).
- Caché: los archivos con hash de `/_astro/` se sirven con `immutable` durante un año (`public/_headers`); el HTML revalida siempre.
- Lighthouse CI mide Inicio, Eventos, un detalle de evento, Equipo y Unirme (mediana de 5).
- Diagnóstico de fluidez: manual (`perf-diag.yml`), nunca en la suite normal. Dos modos: `script` (scrollTo por cuadro, comparable con mediciones antiguas) y `rueda` (gesto de rueda real por CDP, el que refleja el scroll del compositor).
