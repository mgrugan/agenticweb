# PCI Concursos

Concursos públicos no Brasil: inscrições abertas e previstas e provas anteriores com gabarito.

Hosted MCP server `https://mcp.pciconcursos.com.br/mcp`, listed in the official MCP registry as `br.com.pciconcursos/concursos`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Listar concursos** (`tools.concursos_listar_concursos.get`): Lista concursos públicos com filtros opcionais de região e professores. Retorna até 30 concursos (destaques primeiro, depois os mais recentes), cada um com até 15 cargos ("cargos_total" diz quantos são): "meta.total_encontrado" diz quantos concursos existem e "meta.link_lista" abre a lista no site.
- **Pesquisar concursos** (`tools.concursos_pesquisar_concursos.get`): Busca concursos por termo livre em título, órgão ou cargo. A busca não inclui sinônimos: para uma profissão com nomes diferentes nos editais (ex.: advogado e procurador), use buscar_por_cargo com cada nome. O parâmetro "uf" é opcional: quando NÃO informado, pesquisa em todos os estados e nacionais. Quando informado, restringe ao estado e aos concursos nacionais (ex: uf="sp" traz SP e nacionais).
- **Pesquisar provas anteriores** (`tools.concursos_pesquisar_provas.get`): Pesquisa provas de concursos anteriores (prova e gabarito) no acervo da PCI Concursos, por termo livre: cargo, órgão, organizadora e/ou ano. Retorna a descrição de cada prova e o link da página dela no site, onde o usuário baixa os arquivos (não há link direto para o PDF). Todas as palavras do termo precisam aparecer na prova: use poucas palavras e, se não vier resultado, tente de novo com menos termos. Um ano no termo (ex: 2023) traz só as provas daquele ano.
