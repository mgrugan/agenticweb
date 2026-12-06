# Rota Nacional

AI API compatible with OpenAI and Anthropic, with personal data handled before the model.

Hosted MCP server `https://rota-nacional.ia.br/mcp`, listed in the official MCP registry as `br.ia.rota-nacional/rota-nacional`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **API index** (`developer.rota_nacional_api_index.get`): Índice da API do Rota Nacional: rotas, cota e como ligar o MCP.
- **Listar modelos** (`developer.rota_nacional_listar_modelos.get`): O catálogo curado de modelos `rota/*`, com janela de contexto e uso indicado. Público.
- **Listar radar** (`developer.rota_nacional_listar_radar.get`): Briefings de engenharia reescritos pela Rota Nacional, com o link da fonte e o teste grátis. Público. Todo o histórico público dos bookmarks, inclusive os que renderam Guia. O modelo decide quando há orientação útil ao RN; segurança fica em Cyber. Navegue por page ou leia /pt/radar/feed.json e /pt/radar/feed.xml. Páginas `/pt/radar/` e `/en/radar/`.
- **Listar cyber** (`developer.rota_nacional_listar_cyber.get`): Briefings de cibersegurança e notícias reescritos pela Rota Nacional, no ângulo de prompt, documento e chave. Público. Todo o histórico Cyber, sem notícias gerais da Inova e sem gerar Guias. Navegue por page ou leia /pt/cyber/feed.json e /pt/cyber/feed.xml. Páginas `/pt/cyber/` e `/en/cyber/`.
