# Galetos (Aldeota, Fortaleza)

Galeto assado na Aldeota, Fortaleza: horário, entrega e taxa por bairro, link para pedir e rota.

Hosted MCP server `https://pedegaletos.com.br/mcp`, listed in the official MCP registry as `br.com.pedegaletos/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **galetos_aldeota_get_hours** (`tools.mcp_galetos_aldeota_get_hours.get`): Use quando perguntarem se a Galetos (Aldeota, Fortaleza) está aberta agora ou a que horas abre numa data. Devolve aberto/fechado, abre, fecha, o resumo do horário (lido do cardápio digital) e o fuso de Fortaleza. Opening hours and open-now status.
- **galetos_aldeota_get_order_link** (`tools.mcp_galetos_aldeota_get_order_li.get`): Use quando a pessoa quiser pedir: devolve o link do cardápio digital (itens, preços, pagamento) ou do WhatsApp com a mensagem já citando a loja e o pedido. Não faz o pedido; a pessoa conclui no link. Get the ordering link.
- **galetos_aldeota_como_chegar** (`tools.mcp_galetos_aldeota_como_chegar.get`): Use quando a pessoa for retirar no balcão: devolve o endereço da loja na Aldeota, em Fortaleza, e o link de rota do Google Maps a partir de uma origem opcional. Directions to the store for pickup.
- **galetos_aldeota_dados_da_loja** (`tools.mcp_galetos_aldeota_dados_da_loj.get`): Use para fatos gerais da Galetos que os outros tools não cobrem: endereço, contato, horário, entrega (bairros, taxas, prazo, mínimo), pagamento ou combos, inteiros ou por grupo. Devolve um objeto JSON. Store facts, optionally filtered by group.
