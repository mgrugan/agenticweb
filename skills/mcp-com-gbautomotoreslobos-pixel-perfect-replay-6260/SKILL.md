# Pixel Perfect Replay 6260

MCP server for pixel-perfect replay functionality

Hosted MCP server `https://gbautomotoreslobos.com/mcp`, listed in the official MCP registry as `com.gbautomotoreslobos/pixel-perfect-replay-6260`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Listar inventario** (`tools.pixel_perfect_replay_listar_inventario.get`): Lista o filtra las unidades del catálogo público de GB Automotores Lobos. Devuelve precio_ars y, cuando hay cotización verificable, precio_usd (blue) y precio_usd_oficial. El estado se basa únicamente en commercial_status. No incluye datos registrales, VTV, titulares, patentes ni multas.
- **Consultar financiación** (`tools.pixel_perfect_replay_consultar_financiacion.get`): Consulta la política general de financiación y, si se proporciona el id público de una unidad, consulta financing_available y financing_notes del catálogo. Devuelve únicamente notas reales, no calcula cuotas ni inventa tasas o planes; cuota_estimada se omite.
- **Consultar permuta** (`tools.pixel_perfect_replay_consultar_permuta.get`): Informa la política verificada de permutas de GB Automotores Lobos. Aclara que se aceptan unidades seleccionadas sujetas a revisión mecánica, verificación registral y tasación presencial; no realiza ni devuelve tasaciones automáticas.
- **Datos de la concesionaria** (`tools.pixel_perfect_replay_datos_concesionaria.get`): Devuelve los datos institucionales publicados por GB Automotores Lobos, incluidos dirección, teléfono, WhatsApp y horarios tomados del contenido compartido por el sitio.
