# Galetos do Brasil Aldeota

Galeto assado em Fortaleza/CE: aberto agora, entrega por bairro, link para pedir e rota.

Hosted MCP server `https://galetosdobrasilaldeota.com.br/mcp`, listed in the official MCP registry as `br.com.galetosdobrasilaldeota/galetos-aldeota`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **galetos_aldeota_get_hours** (`tools.galetos_aldeota_galetos_aldeota_get_hours.get`): Use quando perguntarem se a loja Galetos do Brasil Aldeota está aberta agora ou a que horas abre numa data. Devolve aberto/fechado, abre, fecha e o fuso de Fortaleza. Abre de quarta a segunda, 10h às 15h; fecha às terças. Opening hours and open-now status.
- **galetos_aldeota_get_order_link** (`tools.galetos_aldeota_galetos_aldeota_get_order_li.get`): Use quando a pessoa quiser pedir: devolve o link do cardápio digital (itens, preços, pagamento) ou do WhatsApp com a mensagem já citando a unidade e o pedido. Não faz o pedido; a pessoa conclui no link. Get the ordering link.
- **galetos_aldeota_como_chegar** (`tools.galetos_aldeota_galetos_aldeota_como_chegar.get`): Use quando a pessoa for retirar no balcão: devolve o endereço da loja Aldeota (Av. Antônio Sales, Fortaleza) e o link de rota do Google Maps a partir de uma origem opcional. Directions to the store for pickup.
- **galetos_aldeota_dados_da_loja** (`tools.galetos_aldeota_galetos_aldeota_dados_da_loj.get`): Use para fatos gerais da loja Aldeota que os outros tools não cobrem: endereço, contato, horário, entrega (bairros, prazos, mínimo) ou pagamento, inteiros ou por grupo. Devolve um objeto JSON por campo. Store facts, optionally filtered by group.
