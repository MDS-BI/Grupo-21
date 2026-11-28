# Data Model: Pie de página informativo de demostración de RootSouth

**Feature**: [spec.md](spec.md) | **Research**: [research.md](research.md)

## Persistent Entities

Ninguna. La funcionalidad no crea, edita ni elimina registros, no agrega claves `erp.*` y no modifica las cinco tablas existentes.

## Transient Content Structure

| Bloque | Campos | Reglas de validación |
|--------|--------|----------------------|
| Encabezado de demostración | `eyebrow` | Cadena exacta `ROOTSOUTH® · DATOS DE DEMOSTRACIÓN`. |
| Sección principal | `title`, `description` | Título exacto `SOBRE NOSOTROS`; descripción en español que identifica a RootSouth como marca ficticia de indumentaria urbana con base en Santiago, Chile, y prendas cómodas, duraderas y fáciles de combinar. |
| Columna 1 | `heading`, `story`, `note` | Encabezado exacto `NUESTRA HISTORIA`; relato de 2019, taller de knitwear y polerones, colección anual para todo el país; nota exacta `Información creada solo para esta tienda de ejemplo.` |
| Columna 2 | `heading`, `benefits[4]` | Encabezado exacto `POR QUÉ ELEGIRNOS`; beneficios: envío gratis sobre `$99.000 CLP`, despacho a todo Chile, cambios y devoluciones fáciles, cupón `BIENVENIDO10`. |
| Columna 3 | `heading`, `contact[4]` | Encabezado exacto `CONTACTO`; correo `hola@rootsouth.example`, teléfono `+56 9 0000 0000`, dirección `Av. Providencia 1234, Santiago`, horario `lunes a viernes, 09:00–18:00`. |
| Línea de cierre | `legal` | Cadena exacta `ROOTSOUTH© 2026 · EMPRESA DE DEMOSTRACIÓN · TODOS LOS DATOS SON FICTICIOS`. |

## Relationships

- El bloque de encabezado, la sección principal, las tres columnas y la línea de cierre forman un único componente visual.
- No existen relaciones con Producto, Cliente, Pedido, Carrito, Cupón u Oferta.
- No existen claves foráneas, identificadores persistidos ni referencias a roles.

## State Transitions

Ninguna. El componente es idéntico antes y después de cualquier acción de filtrado, compra, cambio de rol o apertura/cierre de menú.

## Storage Boundaries

- No se lee ni escribe `localStorage`.
- No se usa `erp.role`, `erp.cart`, `erp.products`, `erp.clients`, `erp.orders`, `erp.coupons`, `erp.couponUsage`, `erp.offers` ni `erp.seedVersion`.
- No se capturan datos de usuario ni se inician sesiones.
