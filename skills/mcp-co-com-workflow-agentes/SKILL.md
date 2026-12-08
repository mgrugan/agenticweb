# Workflow — informações para agentes

Consulta pública da Workflow e envio de pedido de proposta por agentes de IA

Hosted MCP server `https://agentes.workflow.com.co/mcp`, listed in the official MCP registry as `co.com.workflow/agentes`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **sobre_a_workflow** (`tools.agentes_sobre_a_workflow.get`): Consulta informações institucionais.
- **listar_servicos** (`tools.agentes_listar_servicos.get`): Lista os serviços presentes nos dados publicados.
- **detalhar_servico** (`tools.agentes_detalhar_servico.get`): Consulta um serviço publicado.
- **academy_cursos** (`tools.agentes_academy_cursos.get`): Apresenta a página do curso.
- **contato** (`tools.agentes_contato.get`): Consulta contatos institucionais publicados.
- **paginas** (`tools.agentes_paginas.get`): Lista páginas e links para Markdown.
