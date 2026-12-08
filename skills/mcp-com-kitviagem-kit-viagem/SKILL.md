# Kit Viagem: travel insurance and currency exchange for Brazilian travelers

Travel insurance by country and international cards/IOF costs for Brazilian travelers.

Hosted MCP server `https://kitviagem.com/mcp`, listed in the official MCP registry as `com.kitviagem/kit-viagem`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Custo de gastar dinheiro no exterior** (`travel.kit_viagem_custo_cambio.get`): Ranking de contas globais, cartões e serviços de câmbio (Wise, Nomad, C6, Inter, cartão de crédito comum, dinheiro em espécie...) pelo custo estimado para gastar um valor em dólares no exterior, com IOF e spread.
- **Buscar seguros, contas internacionais ou eSIM** (`travel.kit_viagem_buscar_produtos.get`): Busca seguros viagem, contas/cartões/câmbio ou eSIM/chip internacional por categoria (seguro, cambio, esim), texto livre, uso (europa, eua, america_sul, argentina, ilimitado...) e preço máximo em reais.
- **Melhores para um uso** (`travel.kit_viagem_melhores_para.get`): Seguros, contas ou eSIMs indicados para um uso (europa, eua, america_sul, argentina, ilimitado, intercambio, mochilao, cruzeiro, familia; viagem_curta, morar_fora, enviar_dinheiro...). Para eSIM (categoria esim) com uso europa, eua ou america_sul, ordena pelo preço do pacote de 7 dias ilimitado.
- **Promoções e cupons em vigor** (`travel.kit_viagem_promocoes_em_vigor.get`): Lista as promoções e cupons que estão valendo hoje, cada uma com fim, cupom, preço (quando há), data da conferência e link. Use quando o usuário perguntar por desconto, cupom ou oferta atual.
- **Categorias, usos e destinos** (`travel.kit_viagem_categorias.get`): Lista categorias (seguro, cambio, esim), ids, usos aceitos e destinos cobertos.
