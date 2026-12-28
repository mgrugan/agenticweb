# WhatsMED, telemedicina no Brasil

Médico online agora, preço, espera e próximo horário por especialidade. Só leitura, sem login.

Hosted MCP server `https://whatsmed.com.br/mcp`, listed in the official MCP registry as `br.com.whatsmed/whatsmed`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Médico por vídeo agora** (`tools.whatsmed_pronto_socorro_24h.get`): Pronto-Socorro 24h da WhatsMED (Brasil), ao vivo: quantos médicos estão online agora, o preço da consulta, a espera típica e o link para começar. Use quando a pessoa quer falar com um médico hoje, sem hora marcada: sintoma leve, renovar receita, avaliação para atestado. Não use em emergência com risco de vida: oriente ligar 192 (SAMU). Não envie nenhum dado da pessoa.
- **Especialidades com horário aberto** (`tools.whatsmed_especialidades_com_horario.get`): Lista as especialidades com horário aberto na WhatsMED nos próximos 30 dias, com o próximo horário, o preço a partir de quanto e o link de cada uma. Use quando a pessoa não sabe qual especialidade está disponível.
- **Regras do atendimento** (`tools.whatsmed_como_funciona.get`): As regras da WhatsMED em poucas linhas, com o link da página: atestado, receita, pedido de exame, atendimento com psicólogo, preço e privacidade. Use para responder se um documento sai numa consulta por vídeo e o que a pessoa paga.
