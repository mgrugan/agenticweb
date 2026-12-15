# CriptoNoticias

Bitcoin and crypto news in Spanish: articles, search, glossary, prices and events. Read-only.

Hosted MCP server `https://www.criptonoticias.com/mcp`, listed in the official MCP registry as `com.criptonoticias/noticias`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Últimas notas** (`finance.noticias_ultimas_notas.get`): Últimas notas publicadas en CriptoNoticias (español), de la más nueva a la más antigua, con resumen, fecha, autor, sección y URL canónica. Filtro opcional por etiqueta (ej.: bitcoin-btc, Ethereum, Argentina) o por sección (slug; usa listar_secciones para ver las actuales, ej.: mercados, regulacion, tecnologia, mineria). English: latest Spanish-language crypto news, optionally filtered by tag or section.
- **Listar secciones** (`finance.noticias_listar_secciones.get`): Lista las secciones (categorías) públicas de CriptoNoticias, con su slug, número de notas y URL. Úsala para elegir el filtro «seccion» de ultimas_notas. English: list the site's public sections/categories.
- **Buscar notas** (`finance.noticias_buscar.get`): Busca en las notas, guías y entradas de la Criptopedia de CriptoNoticias y devuelve las que mejor coinciden, con resumen, fecha y URL. English: keyword search over CriptoNoticias articles (Spanish terms work best).
- **Criptopedia** (`finance.noticias_buscar_criptopedia.get`): Busca en la Criptopedia de CriptoNoticias (explicaciones de conceptos: qué es bitcoin, minería, halving, stablecoins, DeFi…). Para leer una entrada completa, usa get_nota con su URL. English: search CriptoNoticias' crypto encyclopedia (explainers in Spanish).
- **Buscar en el glosario** (`finance.noticias_buscar_glosario.get`): Busca en el glosario de Bitcoin y criptomonedas de CriptoNoticias (términos, acrónimos y frases, con definición breve). No es la Criptopedia: para artículos explicativos usa buscar_criptopedia o get_nota. English: search CriptoNoticias' glossary of terms and acronyms (short definitions; distinct from the Criptopedia encyclopedia).
