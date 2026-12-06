# KivoHub Pesquisa de Leis

Artigos de lei, súmulas e temas do STF, STJ e TST com o link da fonte oficial. Grátis, sem login.

Hosted MCP server `https://leis.kivohub.ai/mcp?src=registro`, listed in the official MCP registry as `ai.kivohub/pesquisa-de-leis`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Busca de leis por assunto** (`tools.pesquisa_de_leis_search_legislation.search`): Busca dispositivos de lei e súmulas por uma pergunta em linguagem natural e devolve os mais próximos, com o link oficial. Cada resultado traz `status`: verified (conferido no texto compilado do Planalto), unverified (ainda não conferido), under_review (o texto desta base difere do oficial e não é exibido) ou revoked (revogado).
