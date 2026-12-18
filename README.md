# Armando Arte

Ecommerce de demostración de mobiliario y diseño a medida, desarrollado con HTML, CSS y JavaScript modular.

## Funcionalidades
- Landing editorial responsive y navegación por ambientes.
- Catálogo JSON, búsqueda, filtros y ordenamiento.
- Favoritos y bolsa persistentes en localStorage.
- Compra simulada exclusivamente en la colección Cocina, con precios de ejemplo del catálogo original.
- Detalle de producto y personalización de material, terminación y dimensiones.
- Descarga local de consultas y resumen de compra; sin envío de datos, cobros ni pedidos reales.

## Ejecutar
Con Node.js instalado, ejecutar `npm test` para las pruebas del carrito.
Para visualizar el sitio, iniciar un servidor HTTP en la raíz (por ejemplo, `python -m http.server 8000`) y abrir http://localhost:8000. No abrir directamente el HTML desde el sistema de archivos porque los catálogos se cargan mediante fetch.

## Estructura
- `index.html`: estructura semántica y diálogos accesibles.
- `css/new.css`: estilos y diseño adaptativo.
- `js/main.js`: interfaz, navegación, catálogo y personalización.
- `js/carrito.js`: estado y cálculos del carrito.
- `js/data/`: catálogos de ejemplo.
- `IMG/`: imágenes originales y fotografía editorial generada para la portada.
- `tests/`: pruebas automatizadas de la lógica de compras.

Los módulos anteriores de las secciones se conservan como referencia del proyecto original y no son cargados por la nueva interfaz.
