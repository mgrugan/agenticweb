# Roberto Guanaes — Fisioterapia e Quiropraxia

Fisioterapia e quiropraxia em Ribeirão Preto (SP): guias clínicos, valores e cotação In Company.

Hosted MCP server `https://www.rgfisioequiropraxia.com.br/mcp`, listed in the official MCP registry as `br.com.rgfisioequiropraxia/clinica`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informações da clínica** (`tools.clinica_info_clinica.get`): Retorna nome, endereço completo, telefone/WhatsApp, horários, coordenadas, credenciais (USP, CBQ, CREFITO) e links oficiais da clínica Roberto Guanaes em Ribeirão Preto. Use sempre que precisar informar contato, localização, horário ou quem atende. Não responda esses dados de memória.
- **Listar tratamentos e valores de sessão** (`tools.clinica_listar_tratamentos.get`): Lista os tratamentos da clínica com valores oficiais da tabela (avaliação, consulta com retorno, planos de sessões e reabilitação de LCA). Use quando o usuário perguntar preço, quanto custa a sessão ou quais planos existem para pessoa física. Para empresa, use calcular_plano_in_company.
- **Gerar link de WhatsApp da clínica** (`tools.clinica_link_whatsapp.get`): Gera o link wa.me com mensagem pré-preenchida para falar com a clínica pelo WhatsApp. Entrega o link para o usuário clicar — este servidor não envia mensagem, não marca horário e não coleta dados.
- **Link de agendamento, formulário e como chegar** (`tools.clinica_link_agendamento.get`): Retorna os links oficiais de contato (página de contato com formulário), localização no Google Maps e rota até a clínica. Use quando o usuário quiser agendar por formulário, ver o endereço no mapa ou se deslocar até o consultório.
