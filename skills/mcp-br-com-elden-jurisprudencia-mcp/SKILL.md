# Elden — Jurisprudência e Legislação Brasileira (MCP)

20M+ acórdãos (STF, STJ, DJEN) e leis na sua IA sem alucinação. Plano grátis permanente.

Hosted MCP server `https://elden.com.br/mcp`, listed in the official MCP registry as `br.com.elden/jurisprudencia-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **pesquisa_juridica** (`tools.jurisprudencia_mcp_pesquisa_juridica.get`): Pesquisa jurídica principal em 1 chamada (somente leitura). Identifica automaticamente o pedido: • TESE ("dano moral por extravio de bagagem"): retorna súmulas/temas, acórdãos próximos (ementa, órgão, link) e artigos de lei. • ARTIGO ("art. 14 do CDC"): retorna texto literal, vigência e link oficial. • SÚMULA ou TEMA ("Súmula 479 do STJ", "Tema 1061"): confere e exibe o enunciado. • PROCESSO (CNJ ou classe+número sem ponto de milhar, ex.: "REsp 2188655"): confere existência, ementa, órgão e link. • PUBLICAÇÃO DJEN / INTEIRO TEOR: chame com abrir_inteiro_teor="<número CNJ>" — abre a publicação 
- **contexto_ler** (`tools.jurisprudencia_mcp_contexto_ler.get`): Resumo rápido de primeiro uso, contexto do advogado e manual do Elden (somente leitura; não consome cota). • o_que="inicio" (padrão): resumo rápido de tudo que o Elden oferece para deixar você mais inteligente no Direito brasileiro + estilos de peça + memória salva + saldo do plano. Chame no primeiro contato, ao abrir conversa nova ou antes de redigir peça; passe `chave` (CNJ ou cliente) para filtrar memórias do caso. • o_que="memoria": busca lembranças por `chave` ou `consulta`. • o_que="estilo" / "estilo_json": lê um estilo (`nome_estilo="padrao"` ou personalizado) ou lista os disponíveis. •
