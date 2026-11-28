# Research: Pie de página informativo de demostración de RootSouth

**Feature**: [spec.md](spec.md) | **Plan**: [plan.md](plan.md)

## Research Tasks and Decisions

### 1. Punto de integración del footer

- **Decision**: Insertar el footer como marcado estático después de `</main>` en `index.html`, antes de `<script type="module" src="/src/main.js">`.
- **Rationale**: `showView()` en `src/app.js` solo alterna la clase `hidden` de las secciones `.view` y re-renderiza hosts específicos; un footer fuera de `<main>` y de esos hosts permanece estable en cualquier vista, rol, filtro o cambio de carrito sin tocar JavaScript.
- **Alternatives considered**:
  - Dentro de `#product-catalog`: rechazado porque `renderCatalog()` reemplaza ese host en cada filtro.
  - Dentro de cada `.view`: rechazado por duplicación y porque exigiría coordinación con permisos por rol.
  - Render desde `boot()` usando un nuevo módulo: rechazado porque modificaría la lógica de arranque, prohibido por la restricción del usuario.

### 2. Forma del componente

- **Decision**: Componente declarativo compuesto por marcado semántico `<footer>`, clases BEM `site-footer*` y reglas CSS dedicadas; sin nuevo módulo JavaScript ni export de render.
- **Rationale**: Los componentes en `src/components/` son funciones que devuelven markup y dependen de que `src/app.js` las llame. El contenido del footer es constante, por lo que un módulo JS añadiría acoplamiento sin valor funcional.
- **Alternatives considered**:
  - `export function siteFooter()` + llamada en `app.js`: rechazado por tocar lógica existente.
  - Usar un componente de terceros: rechazado porque introduce una dependencia innecesaria.
  - Reutilizar el footer presente en `dist/`: rechazado porque `dist/` es un artefacto generado y su texto no usa el casing exacto exigido.

### 3. Estrategia de estilos

- **Decision**: Reutilizar tokens y convenciones actuales: `--surface-dim`, `--text`, `--muted`, `--border`, `--radius: 0px`, tipografía `--font`, mayúsculas con `letter-spacing`, paddings `clamp()` y grid `auto-fit` con `minmax(220px, 1fr)`.
- **Rationale**: Mantiene la estética editorial minimalista y evita nuevos breakpoints: el grid ya reorganiza las tres columnas en pantallas estrechas.
- **Alternatives considered**:
  - Paleta o tipografía nueva: rechazado por romper la consistencia visual.
  - Grid fijo de tres columnas: rechazado por riesgo de desbordamiento en móvil.
  - Estilos inline: rechazado por no seguir las convenciones del proyecto.

### 4. Textos y casing

- **Decision**: Usar literalmente las cadenas del spec, incluidas `ROOTSOUTH® · DATOS DE DEMOSTRACIÓN`, `SOBRE NOSOTROS`, `NUESTRA HISTORIA`, `POR QUÉ ELEGIRNOS`, `CONTACTO` y `ROOTSOUTH© 2026 · EMPRESA DE DEMOSTRACIÓN · TODOS LOS DATOS SON FICTICIOS`.
- **Rationale**: SC-001 exige el 100% de las cadenas; el texto de `dist/` está en title/sentence case y no satisface la aceptación.
- **Alternatives considered**: Copiar el casing del build anterior: rechazado por incumplimiento de criterios de aceptación.

### 5. Aislamiento funcional

- **Decision**: El footer no incluye enlaces, botones, formularios ni atributos `data-view`, `data-requires`, `data-action`, `id="cart-*"` o `id="coupon-*"`.
- **Rationale**: `bindStaticControls()` enlaza todos los `[data-view]`, `applyRolePermissions()` oculta todos los `[data-requires]` y `handleDocumentClick()` gestiona menús; evitar esos atributos impide colisiones accidentales.
- **Alternatives considered**: Añadir enlaces `mailto:`/`tel:`: rechazado porque el spec los trata como datos ilustrativos y no requiere canales reales.

### 6. Validación

- **Decision**: Nuevo test `tests/integration/demo-footer.test.js` con `mountMarkup()` + `startApp()`, más ejecución de `npm run test:002` y `npm run build`.
- **Rationale**: El fixture inyecta el `<body>` de `index.html`, por lo que el footer está disponible sin cambios en helpers. `npm run test:002` es el subconjunto curado y evita tests heredados que importan APIs ya inexistentes en `src/storage.js`.
- **Alternatives considered**: `npx vitest run` completo: rechazado como línea base porque varios archivos legacy fallan por APIs eliminadas, no por este cambio.

## Clarifications Status

No quedan marcadores pendientes de clarificación en la especificación. Las decisiones técnicas pendientes detectadas durante el análisis del frontend quedan resueltas arriba; no se requiere volver a consultar al usuario.
