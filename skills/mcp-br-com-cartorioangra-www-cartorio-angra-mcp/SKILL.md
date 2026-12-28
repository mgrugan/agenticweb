# Cartório Angra — Registro Civil e Tabelionato de Notas

Public read-only MCP for Cartório Angra (Angra dos Reis/RJ): RCPN, Notary, checklists & guides.

Hosted MCP server `https://www.cartorioangra.com.br/mcp`, listed in the official MCP registry as `br.com.cartorioangra.www/cartorio-angra-mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Obter informações institucionais, endereço, horários e plantão** (`tools.cartorio_angra_mcp_get_office_info.get`): Retorna denominação oficial, escopo (RCPN Livros A/B/C/D e Tabelionato de Notas), endereço no Frade (Angra dos Reis/RJ), horários de expediente, plantão de óbitos, canais de atendimento (WhatsApp, telefone, e-mail) e dados do Tabelião titular.
- **Listar serviços de Registro Civil e Tabelionato de Notas** (`tools.cartorio_angra_mcp_list_notary_services.get`): Lista os serviços oficiais do Cartório Angra filtrados opcionalmente por categoria (notas, rcpn, balcao ou all) e/ou palavra-chave.
- **Consultar atos e agendamento do Balcão Virtual** (`tools.cartorio_angra_mcp_get_balcao_virtual_info.get`): Retorna os 7 atos notariais disponíveis pelo Balcão Virtual (videoconferência Jitsi ou WhatsApp), regras para atos que exigem vias originais (DNV/DO/firma) e links de agendamento.
- **Pesquisar guias jurídicos oficiais do Blog do Cartório Angra** (`tools.cartorio_angra_mcp_search_legal_guides.search`): Pesquisa guias práticos publicados pelo Cartório Angra sobre Escritura de Imóveis na Costa Verde, Reforma Tributária e Doação/ITD-RJ, SPU/Terreno de Marinha/Laudêmio, Inventário Extrajudicial, AEV no e-Notariado e Casamento Civil.
- **Consultar perguntas frequentes do Cartório Angra** (`tools.cartorio_angra_mcp_get_faq.get`): Retorna perguntas e respostas oficiais sobre endereço, horários, plantão de óbitos, casamento online, Balcão Virtual, Apostila de Haia, e-Not Provas, Certificado Digital Notarizado gratuito e CENAD.
