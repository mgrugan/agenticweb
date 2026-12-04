# FirmaRED · Sellado y verificación

Timestamp any SHA-256 hash (post-quantum signed), verify FirmaRED codes, read Argentine front pages.

Hosted MCP server `https://firmared.com/mcp`, listed in the official MCP registry as `com.firmared/firmared`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Portada de FirmaRED Hoy** (`tools.firmared_hoy.get`): La portada de FirmaRED Hoy ahora mismo: noticias de 71 medios argentinos e internacionales, cada una con fuente, hora de ingreso sellada y link a la ficha de FirmaRED (no al medio).
- **Pronósticos del Oráculo** (`tools.firmared_oraculo.get`): Los pronósticos del Oráculo de FirmaRED para hoy (qué va a ser noticia mañana), sellados con la hora, y el estado que les dio el Juez.
- **Buscar en FirmaRED Hoy y verificaciones** (`tools.firmared_search.search`): Busca en FirmaRED Hoy (noticias recientes) y en las verificaciones públicas. Devuelve id, título y URL de cada resultado.
- **Constancia de publicación de una nota** (`tools.firmared_constancia.get`): Constancia de publicación de una nota de un medio. Con la dirección (url) de una nota de cualquiera de los medios que sigue FirmaRED Hoy, o con su id, devuelve qué publicó el medio en su canal (título, bajada y fecha), cuándo lo registró FirmaRED (no antes de dos faros públicos, drand y NIST, y no después de un sello de tiempo RFC 3161 de FreeTSA), si después cambió (cada versión con su sello) y el camino hasta el cierre del día, firmado por el Escribano con Ed25519 y con un aval poscuántico ML-DSA-44 y anclado en Bitcoin, con cada prueba para repetir sin FirmaRED. No dice si lo publicado es c
