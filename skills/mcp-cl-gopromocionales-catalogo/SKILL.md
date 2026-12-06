# GoPromocionales (catálogo y cotizador)

Regalos corporativos y merchandising con logo en Chile: busca, cotiza con marcaje y arma kits.

Hosted MCP server `https://mcp.gopromocionales.cl/mcp`, listed in the official MCP registry as `cl.gopromocionales/catalogo`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar productos de GoPromocionales** (`tools.catalogo_gopromo_buscar_productos.get`): Busca en el catálogo de GoPromocionales (Chile) productos que una empresa puede regalar con su logo: libretas, botellas, mochilas, ropa, tecnología y más. Busca en el nombre, la categoría, las especificaciones (material, capacidad, medidas) y la descripción. Si el usuario sabe cuántas unidades, el tope por unidad, un color o una categoría, inclúyelos. Cada resultado trae codigo, nombre, url_ficha, stock, colores, las técnicas de marcaje que ofrece la web y un precio neto de referencia SIN marcaje en el tramo publicado que corresponde a la cantidad (con menos de 20 unidades o sin cantidad, el d
- **Condiciones de compra de GoPromocionales** (`tools.catalogo_gopromo_condiciones.get`): Responde las condiciones generales de compra publicadas por GoPromocionales: precios netos e IVA, carácter referencial, plazo regular y desde cuándo corre, servicio exprés, diseño previo, mínimo de compra, despacho a Santiago y regiones, factura y cómo pedir una cotización formal. Úsala para preguntas que no dependen de un producto.
