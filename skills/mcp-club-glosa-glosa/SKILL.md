# Glosa

Book recommendations with a bookseller's judgement: what to read next, and what connects two books.

Hosted MCP server `https://glosa.club/mcp`, listed in the official MCP registry as `club.glosa/glosa`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar un libro en Glosa** (`media.glosa_buscar_libro.get`): Busca en Glosa un libro por su título (también el original, si la casa lo tiene) o por su autor, y devuelve su id. Sirve para dar con el libro que alguien ha nombrado. Devuelve como mucho cinco, sin paginar: sirve para encontrar un libro, no para recorrer el catálogo.
