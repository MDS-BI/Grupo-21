# Implementation Plan: Pie de página informativo de demostración de RootSouth

**Branch**: `main` (sin rama nueva; `setup-plan.ps1` devolvió `003-add-demo-footer` solo como nombre del directorio de especificación) | **Date**: 2026-11-28 | **Spec**: [spec.md](spec.md)

**Input**: Especificación de `specs/003-add-demo-footer/spec.md` y restricción adicional del usuario: mantener la estructura y los estilos actuales del frontend, agregando únicamente el componente del footer en la vista de tienda sin tocar el almacenamiento ni la lógica existente.

## Summary

Agregar un componente visual estático al final del shell de la tienda RootSouth con encabezado de demostración, sección "SOBRE NOSOTROS", tres columnas informativas y línea legal de cierre. La solución se implementa como marcado semántico en `index.html` más reglas de estilo en `src/styles.css`, reutilizando los tokens visuales existentes. No se modifica `src/app.js`, `src/main.js`, los componentes renderizados por JavaScript, el almacenamiento `erp.*`, los roles ni el carrito.

## Technical Context

**Language/Version**: JavaScript ES modules (`"type": "module"` en `package.json`), HTML y CSS estáticos; sin TypeScript.

**Primary Dependencies**: Vite `^8.2.1`, Vitest `^4.1.10`, jsdom `^30.0.1`. No se usa framework de UI.

**Storage**: `localStorage` con claves `erp.*` gestionadas por `src/storage.js`, `src/module-config.js` y `src/coupons.js`; presente en el proyecto pero estrictamente fuera de alcance para esta funcionalidad.

**Testing**: Vitest con entorno jsdom. Comando curado `npm run test:002`; build de verificación `npm run build`. No hay script de lint ni de typecheck configurado en el proyecto.

**Target Platform**: Aplicación web estática moderna servida por Vite, con comportamiento responsive ya definido en `src/styles.css` para escritorio, tableta y móvil.

**Project Type**: Proyecto único de frontend: shell HTML estático con vistas toggled por clase `hidden` y hosts re-renderizados por módulos ES.

**Performance Goals**: Sin regresiones medibles. El footer debe ser marcado y CSS estáticos, sin solicitudes de red, temporizadores, suscripciones, ni trabajo adicional en el arranque o en los re-renders del carrito/catálogo.

**Constraints**:

- Los textos exactos, el orden de las columnas y la línea de cierre están definidos en [spec.md](spec.md) y no pueden alterarse con estilos de texto transformados que cambien el contenido esperado.
- Se mantiene la estructura actual: footer después de `</main>` y antes del script module en `index.html`; sin nuevas vistas ni cambios en `showView()`.
- Se mantienen los estilos actuales: paleta monocromática, `--radius: 0px`, tipografía Assistant/Helvetica, mayúsculas espaciadas en encabezados y layout responsive existente.
- No usar `data-view`, `data-requires`, `data-action`, `id="cart-*"`, `id="coupon-*"` ni atributos que interactúen con el enlace de controles, permisos o carrito en `src/app.js`.
- No crear rama nueva; continuar en `main`.
- No agregar dependencias ni modificar `dist/` manualmente; `dist/` se regenera solo con `npm run build`.

**Scale/Scope**: Un bloque de footer, una sección principal, tres columnas y una línea legal. Alcance de código: `index.html`, `src/styles.css` y un nuevo test enfocado `tests/integration/demo-footer.test.js`. Sin entidades, migraciones ni contratos de red nuevos.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Resultado | Evidencia |
|-----------|-----------|-----------|
| I. Code Quality & Maintainability | PASS | El cambio es declarativo, usa nombres BEM coherentes con `site-header` y no introduce abstracciones ni lógica nueva. |
| II. Test-First & Verification | PASS | Se planea un test de integración enfocado que verifica textos, aislamiento de almacenamiento y ausencia de controles; se ejecuta `npm run test:002` y `npm run build`. |
| III. User Experience Consistency | PASS | Se reutilizan tokens existentes, jerarquía tipográfica, grid responsive y semántica accesible; no se crean estados ni interacciones nuevas. |
| IV. Performance & Reliability | PASS | Contenido estático sin eventos, red ni re-renders; no afecta rutas críticas de catálogo, carrito ni pago. |
| Quality Standards | PASS | No hay lint/typecheck configurado; la verificación disponible es Vitest + Vite build. Los artefactos de diseño documentan el cambio. |
| Development Workflow | PASS | Incremento pequeño y reversible, con criterios de aceptación explícitos y pasos de validación visual y funcional. |

**Gate before Phase 0**: PASS. No requiere justificaciones de violación.

**Post-Design Re-check**: PASS. El contrato de UI mantiene el footer como contenido inerte, sin nuevas dependencias ni acoplamiento con roles, carrito o almacenamiento; la validación cubre texto, estilos, responsive y regresiones.

## Project Structure

### Documentation (this feature)

```text
specs/003-add-demo-footer/
├── plan.md              # Este archivo (/speckit.plan)
├── research.md          # Phase 0 (/speckit.plan)
├── data-model.md        # Phase 1 (/speckit.plan)
├── contracts/
│   └── ui-footer.md     # Phase 1 (/speckit.plan)
├── quickstart.md        # Phase 1 (/speckit.plan)
└── tasks.md             # Phase 2 (/speckit.tasks; NO creado por /speckit.plan)
```

### Source Code (repository root)

```text
index.html                         # footer estático después de </main>
src/styles.css                     # reglas .site-footer* con tokens existentes
src/app.js                         # sin cambios
src/main.js                        # sin cambios
src/components/                    # sin cambios
src/storage.js                     # sin cambios
src/module-config.js               # sin cambios
src/coupons.js                     # sin cambios
src/checkout.js                    # sin cambios
tests/integration/demo-footer.test.js  # nuevo test enfocado
tests/helpers/app-fixture.js       # reutilizado, sin cambios
dist/                              # generado por npm run build; no editar a mano
```

**Structure Decision**: Proyecto único de frontend. El "componente" del footer se materializa como un bloque semántico estático en `index.html` con estilos BEM en `src/styles.css`. No se crea un módulo `src/components/site-footer.js` porque los componentes existentes son funciones de render que `src/app.js` inyecta en hosts; registrar uno nuevo exigiría tocar el arranque/render, lo cual viola la restricción de no modificar la lógica existente.

## Complexity Tracking

Sin violaciones de la constitución; no se requiere seguimiento de complejidad.
