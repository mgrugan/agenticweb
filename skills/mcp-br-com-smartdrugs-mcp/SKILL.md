# SmartDrugs

Sourced evidence on nootropics, peptides and mushrooms: studies, study doses, drug interactions.

Hosted MCP server `https://smartdrugs.com.br/mcp`, listed in the official MCP registry as `br.com.smartdrugs/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Contatos de emergência** (`tools.mcp_contatos_de_emergencia.get`): Telefones de emergência no Brasil (SAMU 192, Disque-Intoxicação 0800 722 6001, CVV 188, Bombeiros 193, Polícia 190, Disque Saúde 136), com quando ligar para cada um, e a orientação de procurar um profissional de saúde fora de uma emergência. Use primeiro, antes de qualquer conteúdo, quando a pessoa descrever mal-estar, suspeita de intoxicação, sintomas graves ou sofrimento emocional.
- **Buscar substâncias** (`tools.mcp_buscar_substancias.get`): Busca fichas de substâncias do SmartDrugs (nootrópicos, peptídeos, cogumelos, adaptógenos, canabinoides) por nome, apelido ou tema. Pode filtrar por objetivo (ex.: foco, memoria, sono) e por tipo (ex.: peptideo, nootropico). Devolve nome, resumo, objetivos e links. Conteúdo educacional, sem recomendação de uso.
- **Listar objetivos** (`tools.mcp_listar_objetivos.get`): Lista os objetivos usados para organizar as fichas (foco, memória, calma, energia, sono, humor e outros), com quantas fichas cada um tem.
- **Stacks da comunidade** (`tools.mcp_listar_stacks.get`): Lista os stacks públicos montados pelos membros no NeuroAtlas, por pontos (reações e uso como base) ou pelo ranking do mês, com filtro por objetivo. Cada stack traz autor, itens, notas e link.
- **Listar relatos** (`tools.mcp_listar_relatos.get`): Lista os relatos de uso publicados (aprovados pela equipe), de uma substância ou de todas, do mais reagido no ano: título, autor, tempo de uso, texto por bloco (o que usei, como usei, o que percebi, efeitos adversos, cuidados), dados estruturados e fotos. Experiência pessoal, não recomendação.
