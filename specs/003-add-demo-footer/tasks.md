---

description: "Task list for RootSouth demo footer feature"
---

# Tasks: Pie de página informativo de demostración de RootSouth

**Input**: Design documents from `/specs/003-add-demo-footer/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Incluidos porque el plan y el principio II de `.specify/memory/constitution.md` exigen cobertura automatizada del comportamiento visible por el usuario.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- This feature uses the single-project layout defined in `specs/003-add-demo-footer/plan.md`.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirmar el entorno y las restricciones previas al cambio visual.

- [X] T001 [P] Verificar en `.git/HEAD` que la rama actual es `main` y que no se crea una nueva rama para esta funcionalidad
- [X] T002 [P] Confirmar en `.specify/feature.json` que el directorio activo es `specs/003-add-demo-footer`
- [X] T003 [P] Revisar `specs/003-add-demo-footer/plan.md` y confirmar que el alcance de código es solo `index.html`, `src/styles.css` y `tests/integration/demo-footer.test.js`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Validar los prerrequisitos que permiten escribir el test y aplicar estilos sin tocar lógica existente.

**CRITICAL**: No user story work can begin until this phase is complete.

- [X] T004 [P] Confirmar en `tests/helpers/app-fixture.js` que `mountMarkup()` y `startApp()` permiten montar el footer sin modificar el helper
- [X] T005 [P] Confirmar en `src/styles.css` que no existe un selector `.site-footer` previo y que los tokens `--surface-dim`, `--text`, `--muted` y `--border` están disponibles
- [X] T006 [P] Confirmar en `package.json` que `vitest`, `jsdom` y el script `test:002` están disponibles y que no hay script de lint o typecheck que ejecutar

**Checkpoint**: Foundation ready - user story implementation can now begin.

---

## Phase 3: User Story 1 - Transparencia de demostración e identidad de marca (Priority: P1) MVP

**Goal**: Mostrar al final de la tienda un pie de página que identifique el sitio como demostración con datos ficticios y explique la identidad de RootSouth.

**Independent Test**: Abrir la tienda, desplazarse al final y verificar en `index.html` el encabezado exacto, el título `SOBRE NOSOTROS`, la descripción y la línea legal, sin usar carrito ni paneles de gestión.

### Tests for User Story 1

> Write these tests FIRST, ensure they FAIL before implementation.

- [X] T007 [P] [US1] Crear `tests/integration/demo-footer.test.js` con aserciones de contenedor único `.site-footer`, encabezado `ROOTSOUTH® · DATOS DE DEMOSTRACIÓN`, título `SOBRE NOSOTROS`, descripción de marca ficticia y línea `ROOTSOUTH© 2026 · EMPRESA DE DEMOSTRACIÓN · TODOS LOS DATOS SON FICTICIOS`

### Implementation for User Story 1

- [X] T008 [P] [US1] Agregar el marcado base de `<footer class="site-footer">` después de `</main>` en `index.html`, con eyebrow, título, descripción y línea legal, sin columnas aún
- [X] T009 [P] [US1] Agregar estilos base `.site-footer`, `.site-footer__inner`, `.site-footer__eyebrow`, `.site-footer__title`, `.site-footer__description` y `.site-footer__legal` en `src/styles.css` reutilizando tokens existentes
- [X] T010 [US1] Ejecutar `npx vitest run tests/integration/demo-footer.test.js` y confirmar que las aserciones de US1 pasan con el marcado de `index.html`

**Checkpoint**: User Story 1 is fully functional and testable independently.

---

## Phase 4: User Story 2 - Información útil de marca, beneficios y contacto (Priority: P2)

**Goal**: Completar el footer con historia, beneficios y contacto ficticio organizados en tres columnas.

**Independent Test**: Revisar solo las tres columnas del footer en `index.html` y confirmar en `tests/integration/demo-footer.test.js` que contienen los textos requeridos, sin interactuar con carrito ni roles.

### Tests for User Story 2

> Write these tests FIRST, ensure they FAIL before implementation.

- [X] T011 [US2] Extender `tests/integration/demo-footer.test.js` con aserciones para `NUESTRA HISTORIA`, `POR QUÉ ELEGIRNOS`, `CONTACTO`, la nota `Información creada solo para esta tienda de ejemplo.`, los cuatro beneficios y los cuatro datos de contacto

### Implementation for User Story 2

- [X] T012 [P] [US2] Agregar el marcado de tres columnas dentro de `.site-footer` en `index.html`, en el orden definido por `specs/003-add-demo-footer/data-model.md`
- [X] T013 [P] [US2] Agregar estilos `.site-footer__columns`, `.site-footer__column`, `.site-footer__column-title`, `.site-footer__note` y listas sin viñetas en `src/styles.css`
- [X] T014 [US2] Ejecutar `npx vitest run tests/integration/demo-footer.test.js` y confirmar que las aserciones de US1 y US2 pasan usando `tests/integration/demo-footer.test.js`

**Checkpoint**: User Stories 1 AND 2 work independently.

---

## Phase 5: User Story 3 - Coherencia visual y ausencia de regresiones funcionales (Priority: P3)

**Goal**: Integrar el footer con la estética actual y demostrar que no altera almacenamiento, roles ni carrito.

**Independent Test**: Comparar el comportamiento antes y después en `tests/integration/demo-footer.test.js` y `package.json`: el footer debe ser inerte, responsive y las suites curadas de roles, carrito, cupones y checkout deben seguir pasando.

### Tests for User Story 3

> Write these tests FIRST, ensure they FAIL before implementation.

- [X] T015 [US3] Extender `tests/integration/demo-footer.test.js` para verificar que `.site-footer` no contiene `button`, `input`, `a`, `form`, `[data-view]`, `[data-requires]`, `[data-action]` ni ids `cart-*` o `coupon-*`, que `src/styles.css` contiene las reglas BEM del footer y que las claves `erp.*` y el rol no cambian tras `startApp()`

### Implementation for User Story 3

- [X] T016 [P] [US3] Agregar en `src/styles.css` el grid `auto-fit`/`minmax(220px, 1fr)` y los ajustes responsive necesarios para que las columnas se apilen sin superposición en pantallas estrechas
- [X] T017 [P] [US3] Verificar en `index.html` que el footer permanece fuera de `.view` y de los hosts re-renderizados `#product-catalog`, `#cart` y `#coupon-area`
- [X] T018 [US3] Ejecutar `npm run test:002` y confirmar que las pruebas curadas de roles, carrito, cupones y checkout definidas en `package.json` siguen pasando

**Checkpoint**: All user stories are independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Validación final, regresiones visuales y verificación de límites de alcance.

- [X] T019 [P] Revisar `specs/003-add-demo-footer/spec.md` y confirmar que FR-001 a FR-014 y SC-001, SC-003 y SC-004 están cubiertos por `tests/integration/demo-footer.test.js`
- [X] T020 [P] Verificar en `src/app.js`, `src/main.js`, `src/storage.js`, `src/module-config.js`, `src/coupons.js` y `src/checkout.js` que no hay cambios relacionados con el footer
- [X] T021 [P] Ejecutar `npm run build` desde `package.json` y confirmar que `dist/` se regenera sin edición manual
- [X] T022 [P] Validar visualmente `index.html` con `npm run dev` en escritorio, tableta y móvil según `specs/003-add-demo-footer/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: Depend on Foundational completion
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Starts after T006; no dependencies on other stories
- **User Story 2 (P2)**: Depends on T010 because it extends the same footer markup, styles and test file
- **User Story 3 (P3)**: Depends on T014 because it extends the same test file and styles
- Las historias NO se ejecutan en paralelo entre sí porque comparten `index.html`, `src/styles.css` y `tests/integration/demo-footer.test.js`

### Within Each User Story

- Tests MUST be written and fail before implementation
- User Story 1: T007 antes de T008/T009; T010 después de T008 y T009
- User Story 2: T011 antes de T012/T013; T014 después de T012 y T013
- User Story 3: T015 antes de T016/T017; T018 después de T016 y T017

### Parallel Opportunities

- Setup: T001, T002, T003
- Foundational: T004, T005, T006
- User Story 1: T008 y T009 en paralelo después de T007
- User Story 2: T012 y T013 en paralelo después de T011
- User Story 3: T016 y T017 en paralelo después de T015
- Polish: T019, T020, T021, T022 en paralelo después de T018

---

## Parallel Example: User Story 1

```text
# Primero, escribir el test que debe fallar:
Task T007: Crear tests/integration/demo-footer.test.js con aserciones de US1

# Luego, implementar en paralelo:
Task T008: Agregar marcado base en index.html
Task T009: Agregar estilos base en src/styles.css
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. STOP and VALIDATE: ejecutar `npx vitest run tests/integration/demo-footer.test.js` con T010
5. Demo del encabezado, título, descripción y línea legal sin columnas

### Incremental Delivery

1. Setup + Foundational → entorno verificado
2. User Story 1 → MVP de transparencia de demostración
3. User Story 2 → columnas de historia, beneficios y contacto
4. User Story 3 → coherencia visual, responsive y 0 regresiones funcionales
5. Polish → build, validación visual y revisión de alcance

### Parallel Team Strategy

No se recomienda paralelismo entre historias por composición de los mismos archivos. El paralelismo seguro está limitado a Setup, Foundational, pares de implementación dentro de cada historia y tareas de Polish.

---

## Format Validation

- Todos los tasks usan `- [ ]`, ID secuencial T001-T022 y rutas de archivo explícitas.
- Las tareas de Setup, Foundational y Polish no llevan etiqueta de historia.
- Las tareas de US1, US2 y US3 llevan `[US1]`, `[US2]` o `[US3]`.
- El marcador `[P]` aparece solo cuando los archivos son distintos o no dependen de una tarea incompleta.
