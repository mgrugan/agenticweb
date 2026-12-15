# Palosa Uniformes: company uniforms from your logo (Brazil)

Build a company uniform line from a logo: images of each piece and a quote request. Brazil.

Hosted MCP server `https://palosauniformes.com.br/mcp`, listed in the official MCP registry as `br.com.palosauniformes/uniformes`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Produtos da Palosa Uniformes** (`tools.uniformes_listar_produtos.get`): Lista as peças de uniforme que dá para personalizar com o logotipo (modelos, cores de tecido, partes com cor própria, posições do logotipo). Sem preços. (EN: list customizable uniform products.)
- **Sugerir a linha de uniformes pelo ramo da empresa** (`tools.uniformes_sugerir_linha_por_setor.get`): Só quando a pessoa pedir sugestão ou não souber quais peças quer: devolve o kit de peças que a Palosa usa para o ramo da empresa (ou o kit básico, se o ramo não for claro) e o link do simulador com essas peças. Se a pessoa já disse as peças, use montar_linha direto. (EN: suggest a uniform kit when the user has no pieces in mind.)
