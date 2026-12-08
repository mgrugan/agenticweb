# Farmacia Premier

Busca medicamentos de Farmacia Premier: precio, existencia, otras marcas y liga para comprar.

Hosted MCP server `https://farmapremier.com/api/mcp`, listed in the official MCP registry as `com.farmapremier/tienda`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar productos** (`tools.tienda_buscar_productos.get`): Busca en el catálogo por nombre, marca o sustancia activa (p. ej. «losartán», «cerave», «paracetamol 500»). Corrige errores de escritura. Da precio en MXN, existencia, si necesita receta y su «handle».
- **Envíos y formas de pago** (`tools.tienda_envios_y_pagos.get`): Costo de envío, desde cuánto es gratis, a dónde van los refrigerados, formas de pago y la regla de receta.
