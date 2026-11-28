# Quickstart: Pie de página informativo de demostración de RootSouth

**Feature**: [spec.md](spec.md) | **Plan**: [plan.md](plan.md) | **UI contract**: [contracts/ui-footer.md](contracts/ui-footer.md)

## Prerequisites

- Node.js y npm instalados.
- Dependencias del proyecto instaladas (`npm install` si `node_modules/` no existe).
- No se requiere nueva rama: el trabajo continúa en `main`.

## Validation Steps

1. **Verificación visual local**
   - Ejecutar `npm run dev`.
   - Abrir la aplicación en el puerto configurado por Vite (`5173`).
   - Desplazarse al final de la tienda y confirmar el encabezado `ROOTSOUTH® · DATOS DE DEMOSTRACIÓN`, el título `SOBRE NOSOTROS`, las tres columnas y la línea legal de cierre.
   - Repetir en escritorio, tableta y móvil: las columnas deben reorganizarse sin pérdida de texto.

2. **Verificación de contrato de UI**
   - Ejecutar `npx vitest run tests/integration/demo-footer.test.js`.
   - El test debe comprobar los textos exactos, la ausencia de controles interactivos y que el footer no modifica claves `erp.*` ni el rol.

3. **Regresión funcional**
   - Ejecutar `npm run test:002`.
   - Las pruebas curadas de catálogo, carrito, cupones, checkout, roles y navegación deben seguir pasando. No ejecutar la suite heredada completa como línea base porque contiene tests obsoletos para APIs eliminadas.

4. **Build**
   - Ejecutar `npm run build`.
   - El build de Vite debe completarse sin errores. No editar `dist/` manualmente.

## Expected Outcomes

- 100% de las cadenas requeridas visibles y legibles al final de la tienda.
- Un único footer con tres columnas en el orden especificado y línea de cierre exacta.
- Cero cambios en almacenamiento, roles, carrito, cupones ni cálculo de totales.
- Cero dependencias nuevas y cero cambios en la estructura de vistas.
- Estética coherente con la paleta y tipografía actuales de RootSouth.

## Notes

- No hay comando de lint ni typecheck configurado; `npm run build` es la verificación estática disponible.
- Los detalles de contenido están en [data-model.md](data-model.md); las reglas estructurales y de comportamiento están en [contracts/ui-footer.md](contracts/ui-footer.md).
