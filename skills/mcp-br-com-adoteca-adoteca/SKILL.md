# Adoteca — Adoção de Pets no Brasil

Cães e gatos para adoção no Brasil, de ONGs e protetores. Busque por cidade, porte, idade e saúde.

Hosted MCP server `https://api.adoteca.com.br/mcp`, listed in the official MCP registry as `br.com.adoteca/adoteca`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar pets para adoção** (`tools.adoteca_search_pets.search`): Busca em TODO o catálogo de cães e gatos para adoção no Brasil, por filtros como cidade, espécie, porte e idade, ou pelo nome do pet. É a busca padrão de quem quer adotar. Inclui pets adotados, em `status`; cada pet traz o `adoption_url`. Sem pets da raça, `similar_breeds` lista outras com pets.
- **Buscar ONGs e protetores na cidade** (`tools.adoteca_search_rescuers.search`): Use quando perguntarem QUAIS ONGs ou protetores existem em uma cidade. Lista quem tem pets no catálogo ali, com o link de cada um. Vem só de anúncios, que podem ser antigos: não é registro completo e não indica se a ONG está ativa nem se tem vaga para acolher.
- **Encontrar a cidade no catálogo** (`tools.adoteca_search_cities.search`): Converte o nome de uma cidade (com ou sem acento, com erro de grafia) no slug oficial do catálogo, com a UF. Use quando a pessoa citar uma cidade. `ambiguous` vem true quando o nome existe em mais de um estado. Não traz os números da cidade.
- **Ver números do catálogo na cidade** (`tools.adoteca_get_city_stats.get`): Números do catálogo em UMA cidade já resolvida: quantos pets, por espécie, porte e idade, entradas em 24h, adoções, quantas ONGs e as raças mais comuns. Use para 'quantos pets tem em X?'. Não devolve pets, não resolve o nome da cidade e não lista QUAIS são as ONGs.
- **Listar raças com pets** (`tools.adoteca_list_breeds.get`): Raças com pets no catálogo hoje, mais comuns primeiro, com o slug aceito no filtro `breed`. Use quando perguntarem quais raças existem ou antes de filtrar por raça. A maioria do catálogo é SRD (sem raça definida).
- **Consultar guias da Adoteca** (`tools.adoteca_search_guides.search`): Guias da Adoteca sobre adoção, saúde e cuidados especiais (FIV, FeLV, leishmaniose, pet surdo, custos) e ajuda sobre como o site funciona. Use para dúvidas que não são busca de pets. Cada guia traz `summary` e `url`; lista vazia significa que não há guia sobre o tema.
