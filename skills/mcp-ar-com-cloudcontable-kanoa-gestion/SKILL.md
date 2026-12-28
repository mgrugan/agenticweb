# CloudContable · hojas de módulo

Kanoa Gestión por módulo: qué datos entran, qué documentos salen y qué decide el contador.

Hosted MCP server `https://cloudcontable.com.ar/mcp`, listed in the official MCP registry as `ar.com.cloudcontable/kanoa-gestion`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Módulos de Kanoa Gestión con hoja en el sitio** (`tools.kanoa_gestion_modulos_de_kanoa_gestion.get`): Índice de las hojas de módulo de cloudcontable.com.ar: identificador, nombre, de qué trata cada una y su dirección. La hoja entera de un módulo se pide con modulo_de_kanoa_gestion.
- **Leer la hoja de un módulo de Kanoa Gestión** (`tools.kanoa_gestion_modulo_de_kanoa_gestion.get`): La hoja de un módulo de punta a punta: qué datos entran, qué documentos e informes salen, las secciones que explican qué hace el sistema, lo que decide el contador, las preguntas y las normas oficiales citadas con su enlace. No incluye precios, planes ni plazos.
