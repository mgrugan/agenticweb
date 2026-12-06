# CalmVoy

Requisitos para viajar desde España, por país, con fuente oficial y fecha. Solo lectura.

Hosted MCP server `https://mcp.calmvoy.com/mcp`, listed in the official MCP registry as `com.calmvoy/fichas-de-pais`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ver la ficha de país** (`tools.fichas_de_pais_ver_ficha_pais.get`): Requisitos para viajar desde España a un país, tal como los publica CalmVoy en calmvoy.com/paises: documentación, emergencias, sanidad, conducir y dinero, cada apartado con su fuente oficial y la fecha en que se comprobó. Úsala cuando la persona pregunte qué necesita para viajar a un país (pasaporte, visado, vacunas, seguro, carné de conducir, moneda, teléfonos de emergencia). Pasa el país; si menciona una ciudad, pásala también. Vale para documentación española. Sin argumentos enseña los países disponibles.
- **Listar los países con ficha** (`tools.fichas_de_pais_listar_paises_calmvoy.get`): Los países con ficha de CalmVoy (requisitos para viajar desde España, con fuente oficial) y sus destinos. Sin interfaz.
