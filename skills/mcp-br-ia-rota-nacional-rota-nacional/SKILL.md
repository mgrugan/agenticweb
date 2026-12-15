# Rota Nacional

AI API compatible with OpenAI and Anthropic, with personal data handled before the model.

Hosted MCP server `https://rota-nacional.ia.br/mcp`, listed in the official MCP registry as `br.ia.rota-nacional/rota-nacional`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **API index** (`developer.rota_nacional_api_index.get`): Índice da API do Rota Nacional: rotas, cota e como ligar o MCP.
- **Listar modelos** (`developer.rota_nacional_listar_modelos.get`): Lista os modelos comerciais disponíveis com IDs oficiais dos fabricantes (GPT, Claude, Gemini, GLM e DeepSeek), janela de contexto e uso indicado. Público.
- **Listar radar** (`developer.rota_nacional_listar_radar.get`): Briefings de engenharia reescritos pela Rota Nacional, com o link da fonte e o teste grátis. Público. Todo o histórico público dos bookmarks, inclusive os que renderam Guia. O modelo decide quando há orientação útil ao RN; segurança fica em Cyber. Navegue por page ou leia /pt/radar/feed.json e /pt/radar/feed.xml. Páginas `/pt/radar/` e `/en/radar/`.
