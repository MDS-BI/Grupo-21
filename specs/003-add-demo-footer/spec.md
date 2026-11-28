# Feature Specification: Pie de página informativo de demostración de RootSouth

**Feature Branch**: `Ninguna: se continúa en main por instrucción explícita de no crear otra rama`

**Created**: 2026-11-28

**Status**: Draft

**Input**: User description: "Agregar un pie de página (footer) informativo con la sección 'Sobre nosotros' al final de la tienda RootSouth, dejando explícito que es una empresa de demostración con datos ficticios. Debe mantener la estética actual de la página e incluir: encabezado 'ROOTSOUTH® · DATOS DE DEMOSTRACIÓN', título 'SOBRE NOSOTROS' y descripción de RootSouth como marca ficticia de indumentaria urbana con base en Santiago, Chile, que diseña prendas cómodas, duraderas y fáciles de combinar. Debajo, tres columnas: (1) 'NUESTRA HISTORIA' contando que nació en 2019 como taller de knitwear y polerones hasta lanzar una colección anual para todo el país, con la nota 'Información creada solo para esta tienda de ejemplo.'; (2) 'POR QUÉ ELEGIRNOS' con envío gratis sobre $99.000 CLP, despacho a todo Chile, cambios y devoluciones fáciles, y cupón de bienvenida BIENVENIDO10; (3) 'CONTACTO' con correo hola@rootsouth.example, teléfono +56 9 0000 0000, dirección Av. Providencia 1234, Santiago, y horario lunes a viernes, 09:00–18:00. Al final, una línea de cierre que diga 'ROOTSOUTH© 2026 · EMPRESA DE DEMOSTRACIÓN · TODOS LOS DATOS SON FICTICIOS'. Este cambio es solo visual y no debe alterar las 5 tablas, los roles ni la lógica del carrito. SIN CREAR OTRA RAMA"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Transparencia de demostración e identidad de marca (Priority: P1)

Como visitante de la tienda RootSouth, quiero encontrar al final de la página un pie de página que identifique claramente el sitio como una demostración con datos ficticios y que explique quién es la marca, para no confundir la experiencia de ejemplo con una empresa real.

**Why this priority**: Es el valor central del cambio: hace explícita la naturaleza ficticia de la tienda y entrega contexto de marca sin modificar la experiencia de compra.

**Independent Test**: Se puede probar desplazándose al final de la tienda y verificando que el encabezado, el título, la descripción y la línea de cierre requeridos estén presentes y sean legibles, sin depender de ninguna acción de compra.

**Acceptance Scenarios**:

1. **Dado** que un visitante abre la tienda RootSouth, **cuando** se desplaza al final de la página, **entonces** visualiza un pie de página con el encabezado exacto `ROOTSOUTH® · DATOS DE DEMOSTRACIÓN`.
2. **Dado** que el pie de página es visible, **cuando** el visitante lee la sección principal, **entonces** visualiza el título exacto `SOBRE NOSOTROS` y la descripción de RootSouth como marca ficticia de indumentaria urbana con base en Santiago, Chile, que diseña prendas cómodas, duraderas y fáciles de combinar.
3. **Dado** que el visitante llega al final del pie de página, **cuando** lee la última línea, **entonces** visualiza exactamente `ROOTSOUTH© 2026 · EMPRESA DE DEMOSTRACIÓN · TODOS LOS DATOS SON FICTICIOS`.

---

### User Story 2 - Información útil de marca, beneficios y contacto (Priority: P2)

Como visitante de la tienda de ejemplo, quiero que el pie de página resuma la historia de RootSouth, los beneficios de compra y los datos de contacto ficticios, para entender la propuesta de la marca sin salir de la tienda.

**Why this priority**: Completa la sección "Sobre nosotros" con información concreta y mantiene la coherencia comercial de la tienda de demostración.

**Independent Test**: Se puede probar revisando únicamente las tres columnas del pie de página y confirmando que cada una contenga los textos requeridos, sin interactuar con el carrito ni con paneles de gestión.

**Acceptance Scenarios**:

1. **Dado** que el pie de página está visible, **cuando** el visitante lee la primera columna, **entonces** visualiza el título `NUESTRA HISTORIA`, el relato de que RootSouth nació en 2019 como un taller de knitwear y polerones hasta lanzar una colección anual para todo el país, y la nota exacta `Información creada solo para esta tienda de ejemplo.`
2. **Dado** que el pie de página está visible, **cuando** el visitante lee la segunda columna, **entonces** visualiza el título `POR QUÉ ELEGIRNOS` y los cuatro puntos: envío gratis sobre $99.000 CLP, despacho a todo Chile, cambios y devoluciones fáciles, y cupón de bienvenida BIENVENIDO10.
3. **Dado** que el pie de página está visible, **cuando** el visitante lee la tercera columna, **entonces** visualiza el título `CONTACTO` y los datos `hola@rootsouth.example`, `+56 9 0000 0000`, `Av. Providencia 1234, Santiago` y `lunes a viernes, 09:00–18:00`.

---

### User Story 3 - Coherencia visual y ausencia de regresiones funcionales (Priority: P3)

Como administrador o visitante de la tienda, quiero que el nuevo pie de página se integre con la estética actual y que no cambie el funcionamiento existente, para conservar la confianza en la tienda y evitar efectos secundarios en la demostración.

**Why this priority**: El cambio solicitado es estrictamente visual; cualquier alteración de los datos, los roles o el carrito convertiría un ajuste informativo en una regresión funcional.

**Independent Test**: Se puede probar comparando la tienda antes y después del cambio: el pie de página debe verse coherente con el diseño actual, mientras las cinco tablas, los roles y el carrito mantienen exactamente su comportamiento previo.

**Acceptance Scenarios**:

1. **Dado** que la tienda RootSouth tiene una estética editorial minimalista actual, **cuando** se muestra el nuevo pie de página, **entonces** sus colores, tipografía, espaciado, jerarquía y estructura de columnas resultan coherentes con el resto de la página, sin introducir un estilo ajeno.
2. **Dado** que existen cinco tablas en el sistema, **cuando** se usa la tienda con el nuevo pie de página, **entonces** la estructura, los registros y la información accesible de esas cinco tablas permanecen sin cambios.
3. **Dado** que existen los roles Cliente, Vendedor y Gerente General, **cuando** se navega con cada rol, **entonces** sus permisos, vistas y acciones visibles permanecen sin cambios y el pie de página no otorga accesos nuevos.
4. **Dado** que un visitante agrega artículos, cambia cantidades, elimina artículos o aplica un cupón, **cuando** interactúa con el pie de página o con el final de la página, **entonces** el carrito, los subtotales, los totales y los descuentos se comportan exactamente como antes.

---

### Edge Cases

- ¿Qué ocurre si el visitante abre la tienda en una pantalla estrecha y las tres columnas no caben una junto a otra? El contenido debe reorganizarse de forma legible, sin superposición ni pérdida de información.
- ¿Qué ocurre si el visitante tiene el carrito vacío, tiene artículos o navega con cualquier rol? El pie de página debe mostrar el mismo contenido informativo y no debe alterar el estado del carrito ni los permisos.
- ¿Qué ocurre con caracteres especiales como `®`, `©`, `·`, `–`, `$` y el formato de hora `09:00–18:00`? Deben visualizarse completos y legibles.
- ¿Qué ocurre si el visitante solo lee la línea de cierre? Debe poder reconocer que la tienda es una empresa de demostración y que todos los datos son ficticios.
- ¿Qué ocurre si el texto de una columna es más extenso que otro? La jerarquía visual debe mantenerse y todos los textos deben seguir accesibles sin recortes.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La tienda DEBE mostrar un pie de página informativo al final de la experiencia de compra de RootSouth.
- **FR-002**: El pie de página DEBE incluir el encabezado exacto `ROOTSOUTH® · DATOS DE DEMOSTRACIÓN`.
- **FR-003**: El pie de página DEBE incluir el título exacto `SOBRE NOSOTROS` y una descripción que identifique a RootSouth como una marca ficticia de indumentaria urbana con base en Santiago, Chile, que diseña prendas cómodas, duraderas y fáciles de combinar.
- **FR-004**: Debajo de la descripción, el pie de página DEBE mostrar tres columnas tituladas exactamente `NUESTRA HISTORIA`, `POR QUÉ ELEGIRNOS` y `CONTACTO`.
- **FR-005**: La columna `NUESTRA HISTORIA` DEBE relatar que RootSouth nació en 2019 como un taller de knitwear y polerones hasta lanzar una colección anual para todo el país, e incluir la nota exacta `Información creada solo para esta tienda de ejemplo.`
- **FR-006**: La columna `POR QUÉ ELEGIRNOS` DEBE incluir envío gratis sobre $99.000 CLP, despacho a todo Chile, cambios y devoluciones fáciles, y el cupón de bienvenida `BIENVENIDO10`.
- **FR-007**: La columna `CONTACTO` DEBE incluir el correo `hola@rootsouth.example`, el teléfono `+56 9 0000 0000`, la dirección `Av. Providencia 1234, Santiago` y el horario `lunes a viernes, 09:00–18:00`.
- **FR-008**: El pie de página DEBE finalizar con la línea exacta `ROOTSOUTH© 2026 · EMPRESA DE DEMOSTRACIÓN · TODOS LOS DATOS SON FICTICIOS`.
- **FR-009**: El pie de página DEBE mantener la estética actual de RootSouth: apariencia editorial minimalista, paleta monocromática en blanco, negro y grises, texto en mayúsculas espaciadas para los títulos y jerarquía visual coherente con el resto de la tienda.
- **FR-010**: El cambio DEBE ser exclusivamente visual: NO DEBE modificar las cinco tablas existentes, su estructura ni sus datos.
- **FR-011**: El cambio NO DEBE modificar los roles existentes, sus permisos ni las vistas asociadas a Cliente, Vendedor y Gerente General.
- **FR-012**: El cambio NO DEBE modificar la lógica del carrito, incluidas altas, bajas, cambios de cantidad, subtotales, totales, cupones y cálculos de envío.
- **FR-013**: El pie de página NO DEBE capturar datos, iniciar sesiones, cambiar roles ni crear, editar o eliminar información de las cinco tablas.
- **FR-014**: Todo el contenido del pie de página DEBE estar en español y usar CLP para el monto indicado.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de las cadenas textuales exigidas (encabezado, título, descripción, tres títulos de columna, nota, cuatro beneficios, cuatro datos de contacto y línea de cierre) está presente y legible al final de la tienda.
- **SC-002**: En una revisión con al menos 5 personas, 4 de 5 reconocen que RootSouth es una demostración con datos ficticios en menos de 30 segundos después de ver el pie de página.
- **SC-003**: En una comparación antes y después, se detectan 0 cambios en las cinco tablas, 0 cambios en los tres roles y 0 cambios en los resultados de las acciones del carrito.
- **SC-004**: En tres tamaños de pantalla representativos (escritorio, tableta y móvil), el 100% del contenido del pie de página permanece visible y legible sin superposiciones ni pérdida de texto.
- **SC-005**: Al menos 4 de 5 revisores califican la integración visual del pie de página con la estética actual de RootSouth como coherente o muy coherente.

## Assumptions

- La "estética actual" corresponde al estilo editorial minimalista ya establecido para la tienda RootSouth: fondos claros, monocromía en negro y grises, bordes rectos, tipografía sans-serif y énfasis en mayúsculas espaciadas.
- El pie de página forma parte de la tienda RootSouth y se muestra al final de la experiencia de compra; no se crea una página nueva ni una sección de gestión adicional.
- Los datos de contacto son ilustrativos y forman parte de la demostración; no se requiere habilitar canales reales de atención, envío de correos o llamadas.
- Las "cinco tablas" se refieren a las cinco estructuras de datos existentes del sistema; este cambio no incluye migraciones, altas, bajas ni ediciones.
- Los roles existentes son Cliente, Vendedor y Gerente General; el pie de página debe verse sin alterar sus permisos.
- Dependencia: se requiere la tienda RootSouth existente y la definición actual de sus cinco tablas, roles y carrito como línea base de comparación.
- No se crea una rama nueva porque el usuario lo indicó explícitamente; el trabajo continúa en la rama actual.
