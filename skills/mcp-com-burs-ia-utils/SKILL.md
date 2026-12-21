# Burs-IA Utils

Free deterministic utilities for agents, no key: Colombian NIT, holidays, VAT, CUFE, airports.

Hosted MCP server `https://utils.burs-ia.com/mcp/puerta`, listed in the official MCP registry as `com.burs-ia/utils`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar herramienta** (`tools.utils_buscar.get`): Busca entre las 502 herramientas de Burs-IA Utils por palabras clave (español o inglés) y un grupo opcional, y devuelve el nombre canónico, el título en español, una línea de descripción y un resumen de la entrada de cada coincidencia. Cuándo: antes de usar, para saber qué herramienta sirve y qué argumentos pide. Efectos secundarios: ninguno (sin red, sin estado). Determinista. Límites: consulta de hasta 200 caracteres, hasta 10 resultados. EN: Searches the 502 Burs-IA Utils tools by keywords (Spanish or English) and an optional group; returns each match's canonical name, Spanish title, one-li
