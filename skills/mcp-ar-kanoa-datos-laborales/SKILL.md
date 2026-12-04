# Kanoa · Datos laborales de Argentina

Convenios colectivos, escalas salariales y vencimientos de Argentina. Sólo lectura, sin cuenta.

Hosted MCP server `https://kanoa.ar/mcp`, listed in the official MCP registry as `ar.kanoa/datos-laborales`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar convenio colectivo** (`tools.datos_laborales_kanoa_buscar_convenio.get`): Lista los convenios colectivos de trabajo de Argentina que tienen escala salarial actualizada en Kanoa, con su número, nombre, la vigencia más reciente cargada y cuántas categorías tiene. Sólo figuran los convenios con una vigencia de los últimos 3 meses. Sin texto, lista todos.
- **Buscar en el manual de Kanoa** (`tools.datos_laborales_kanoa_ayuda_buscar.get`): Busca en el manual de ayuda de Kanoa (liquidación de sueldos, Libro de Sueldos Digital, F.931, fichadas, facturación, contabilidad) y devuelve los artículos con su enlace público.
