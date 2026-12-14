<div align="center">

<img src="assets/brand/polibyte-wordmark.svg" alt="PoliByte" width="280">

**El sitio web de PoliByte, el Club de la Carrera de Software de la ESPOCH (Riobamba, Ecuador).**

[English](README.md) · [Español](README.es.md)

[![CI](https://github.com/Herr-Zitronen/Polibyte_2.0/actions/workflows/ci.yml/badge.svg)](https://github.com/Herr-Zitronen/Polibyte_2.0/actions/workflows/ci.yml)
[![Licencia: Todos los derechos reservados](https://img.shields.io/badge/licencia-Todos%20los%20derechos%20reservados-red.svg)](LICENSE)
![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white)

**[Ver el sitio →](https://polibyte-site.der-zitronen-saft.workers.dev)**

</div>

<p align="center">
  <img src="docs/media/demo.gif" alt="Recorrido por la página de inicio de PoliByte: portada, próximo evento, resumen de eventos y sección para unirse" width="760">
</p>

## Lo más destacado

- **El rendimiento es una puerta, no una meta.** Lighthouse CI hace fallar el build si Inicio se sale del presupuesto (rendimiento ≥ 90, accesibilidad ≥ 95, CLS ≤ 0,05) y una prueba limita el JavaScript por página a 20 KB.
- **Guiado por pruebas, en tres anchos.** Cada historia de usuario empieza como pruebas que fallan: Vitest para la lógica, Playwright para el comportamiento y las capturas a 1440, 1000 y 390 px, y axe para la accesibilidad.
- **Movimiento que respeta al usuario.** Solo se animan `transform` y `opacity`, y `prefers-reduced-motion` deja todo visible y quieto.
- **Contenido tipado, con preview por rama.** Eventos, proyectos y miembros son Markdown validado con Zod; un dato faltante rompe el build. Cada rama tiene su propio preview en Cloudflare.

## Inicio rápido

Requiere la versión de Node de [`.node-version`](.node-version).

```bash
npm ci
npm run dev        # http://localhost:4321
```

| Script | Qué hace |
|---|---|
| `npm run dev` / `build` / `preview` | Desarrollar, construir en `dist/`, servir el build |
| `npm run test` | Pruebas unitarias (Vitest) |
| `npm run e2e` | Pruebas de extremo a extremo, visuales y de accesibilidad (Playwright + axe) |
| `npm run check` | Tipos, lint y pruebas unitarias |

## Cómo está construido

| Capa | Elección |
|---|---|
| Framework | [Astro](https://astro.build) con TypeScript estricto; islas solo donde hay interacción |
| Estilos | CSS propio y tokens de diseño, sin framework de UI |
| Contenido | Content collections de Astro validadas con [Zod](https://zod.dev) |
| Movimiento | Scroll suave con [Lenis](https://lenis.darkroom.engineering) solo en escritorio; View Transitions nativas |
| Hosting | Cloudflare Workers sirviendo assets estáticos |
| Pruebas | Vitest, Playwright, `@axe-core/playwright`, Lighthouse CI |

Algunas decisiones que vale la pena leer: solo dos estilos de botón, un único color de acento (oro), una sola capa de grano por página, y layouts de dos columnas que se apilan en un punto de quiebre explícito en vez de romperse. La justificación completa está en [`DESIGN.md`](DESIGN.md).

## Calidad y despliegue

```
push / pull request ─► GitHub Actions: tipos, lint, Vitest, build, Lighthouse, Playwright + axe
                   └─► Cloudflare Workers Builds: main → producción, otra rama → preview
```

GitHub prueba y Cloudflare publica. La protección de ramas impide fusionar en `staging` y `main` si fallan los checks, y `main` además rechaza contenido de ejemplo. Detalle en [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Documentación

| Documento | Para qué sirve |
|---|---|
| [`DESIGN.md`](DESIGN.md) | Especificación visual: tokens, componentes, movimiento, accesibilidad, rendimiento |
| [`CONTENT_MODEL.md`](CONTENT_MODEL.md) | Esquemas y reglas de eventos, proyectos y miembros |
| [`BACKLOG.md`](BACKLOG.md) | Historias de usuario con criterios de aceptación |
| [`docs/CONTENIDO.md`](docs/CONTENIDO.md) | Cómo cargar contenido real sin tocar código |
| [`docs/DEPLOY.md`](docs/DEPLOY.md) | Despliegue y protección de ramas |
| [`docs/TEST_PLAN.md`](docs/TEST_PLAN.md) | Plan de pruebas por historia |

## Contribuir

Lee [`CONTRIBUTING.md`](CONTRIBUTING.md) (en inglés). Los reportes de seguridad van por el canal privado descrito en [`SECURITY.md`](SECURITY.md).

## Licencia y créditos

El código tiene [todos los derechos reservados](LICENSE): no se permite su uso, copia ni distribución sin permiso explícito. Los fondos del Chimborazo derivan de una fotografía CC BY-SA 4.0; ver [`CREDITS.md`](CREDITS.md).

## Autor y contacto

Hecho por [Herr-Zitronen](https://github.com/Herr-Zitronen). Contacto del club: club.polibyte@espoch.edu.ec · [@polibyte_espoch](https://instagram.com/polibyte_espoch) en Instagram.
