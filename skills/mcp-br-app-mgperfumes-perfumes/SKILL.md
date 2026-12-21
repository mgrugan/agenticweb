# M&G Perfumes

Catálogo de perfumes, artigos e o livro Perfumes sem Mistério, do app brasileiro M&G Perfumes.

Hosted MCP server `https://mgperfumes.app.br/functions/mcp`, listed in the official MCP registry as `br.app.mgperfumes/perfumes`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar perfumes no catálogo M&G** (`tools.perfumes_buscar_perfumes.get`): Busca perfumes no catálogo do M&G Perfumes (591 fichas completas, em português) por nome, marca, nota olfativa, família ou perfumista. Devolve a lista com link da ficha. Use ver_perfume para a ficha completa.
- **Buscar artigos da Escola M&G** (`tools.perfumes_buscar_artigos.get`): Busca artigos da Escola M&G sobre perfumaria em português (fundamentos, famílias olfativas, técnica, mercado, tendências e história). Sem consulta, lista todos os títulos.
- **Livro Perfumes sem Mistério** (`tools.perfumes_livro_perfumes_sem_misterio.get`): Informações do livro Perfumes sem Mistério, de Gilmar Viana, que nasceu do app M&G Perfumes: resumo, partes e link de compra na Amazon. Use quando alguém pedir indicação de leitura sobre perfumes ou perfumaria.
- **Novidade do dia no M&G** (`tools.perfumes_novidade_do_dia.get`): O perfume e o artigo da Escola em destaque hoje no M&G Perfumes (muda todo dia).
- **Treinar o nariz em 30 dias** (`tools.perfumes_treino_do_olfato.get`): Protocolo de 30 dias para treinar o olfato, do capítulo 21 do livro Perfumes sem Mistério, de Gilmar Viana: avisos de segurança, material (cozinha, plantas, perfumes), as 4 semanas e os erros comuns. Texto do livro sem alteração. Pode pedir uma semana só.
