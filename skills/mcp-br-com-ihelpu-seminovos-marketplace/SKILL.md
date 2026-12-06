# iHelpU Seminovos — iPhones usados no RS

iPhones usados e seminovos à venda no RS (Brasil): estoque ao vivo, preços e 9 lojas iHelpU.

Hosted MCP server `https://seminovos.ihelpu.com.br/mcp`, listed in the official MCP registry as `br.com.ihelpu.seminovos/marketplace`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar iPhones usados à venda** (`tools.marketplace_buscar_iphones.get`): Busca iPhones (e outros Apple) usados e seminovos disponíveis agora no marketplace iHelpU, no RS. Filtra por modelo, capacidade, cidade de retirada, preço máximo e saúde mínima da bateria. Retorna preço, estado, bateria, garantia, loja onde está e link de compra.
- **Preço de referência do iPhone usado** (`tools.marketplace_preco_iphone_usado.get`): Preço mediano e faixa de preço de iPhone usado por modelo e capacidade, calculados com o estoque atual e os vendidos nos últimos 90 dias no marketplace iHelpU (mínimo de 3 aparelhos por combinação).
- **Lojas iHelpU no RS** (`tools.marketplace_lojas_ihelpu.get`): Lista as 9 lojas físicas iHelpU no Rio Grande do Sul com endereço, telefone, horário de funcionamento e link do Google Maps. Opcionalmente filtra por cidade.
- **Como comprar, retirar e garantia** (`tools.marketplace_como_comprar.get`): Regras de compra no marketplace iHelpU: retirada nas lojas, prazos, garantia, pagamento, troca do iPhone antigo (Troca Certa) e área de atendimento.
