# UI Contract: Demo Footer

**Feature**: [spec.md](spec.md) | **Data model**: [data-model.md](data-model.md)

## Scope

Contrato de interfaz interna para el componente visual estático ubicado al final del shell de la tienda RootSouth. No es una API externa, no realiza redirecciones ni expone operaciones.

## Structure Contract

| Elemento | Contrato |
|----------|----------|
| Contenedor | `<footer>` semántico con clase `site-footer`, ubicado después de `</main>` y antes del script de entrada en `index.html`. |
| Encabezado | Texto exacto `ROOTSOUTH® · DATOS DE DEMOSTRACIÓN` con clase de eyebrow. |
| Título | `SOBRE NOSOTROS`, asociado mediante `aria-labelledby` al contenedor. |
| Descripción | Texto de marca ficticia de indumentaria urbana con base en Santiago, Chile, prendas cómodas, duraderas y fáciles de combinar. |
| Columnas | Tres bloques en orden: `NUESTRA HISTORIA`, `POR QUÉ ELEGIRNOS`, `CONTACTO`, con sus contenidos definidos en [data-model.md](data-model.md). |
| Cierre | Última línea visible: `ROOTSOUTH© 2026 · EMPRESA DE DEMOSTRACIÓN · TODOS LOS DATOS SON FICTICIOS`. |

## Naming Contract

- Prefijo BEM: `site-footer`, `site-footer__inner`, `site-footer__eyebrow`, `site-footer__title`, `site-footer__columns`, `site-footer__column`, `site-footer__column-title`, `site-footer__note`, `site-footer__legal`.
- Sin IDs reservados por la aplicación: no `cart-*`, no `coupon-*`, no `data-view`, no `data-requires`, no `data-action`.

## Behavior Contract

- El footer es inerte: no botones, formularios, campos, enlaces ni manejadores de eventos.
- No cambia con el rol activo, el estado del carrito, los filtros ni la vista visible.
- No escribe ni lee almacenamiento; no cambia `erp.*`.
- No realiza solicitudes de red ni carga recursos adicionales.

## Accessibility Contract

- Usa `<footer>`, encabezados jerárquicos y `aria-labelledby` para nombrar la región.
- Los textos son reales en el DOM, no generados por CSS pseudo-elementos.
- Contraste y tamaño de texto acordes con los tokens actuales (`--text`, `--muted`, `--border`).
- En pantallas estrechas las columnas se apilan sin recortes ni superposiciones.

## Validation Contract

- Los textos exigidos deben encontrarse exactamente en el DOM.
- Debe existir exactamente un contenedor `site-footer` en el shell.
- El footer no debe contener elementos interactivos ni atributos de enlace de la aplicación.
- Antes y después de cargar la app, las claves `erp.*` y el rol activo deben permanecer sin cambios atribuibles al footer.
