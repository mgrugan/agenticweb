# Kit Viagem: travel insurance, eSIM and cards abroad for travellers from any country (pt, es, en, ar)

Travel insurance, eSIM and cards abroad for Brazilians and any traveller (pt, es, en, ar).

Hosted MCP server `https://kitviagem.com/mcp`, listed in the official MCP registry as `com.kitviagem/kit-viagem`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Seguro Schengen e eSIM para viajantes de qualquer país (es/en/ar)** (`travel.kit_viagem_para_estrangeiros.get`): For travellers who are NOT Brazilian (Mexican going to Spain, Saudi or Emirati applying for a Schengen visa, American going to Thailand...). Answers in Spanish, English or Arabic with: the Schengen insurance rule (minimum €30,000, EU Visa Code art. 15) and one option (SafetyWing Nomad Insurance, affiliate link); Cuba insurance rule (no buy button); eSIM options (Airalo, Yesim) per destination (Europe, Spain, USA, UK, Thailand, Turkey) with dated prices only where confirmed; and the link to the matching guide at kitviagem.com/es/, /en/ or /ar/. Para viajantes que não são brasileiros.
- **Custo de gastar dinheiro no exterior** (`travel.kit_viagem_custo_cambio.get`): Ranking de contas globais, cartões e serviços de câmbio (Wise, Nomad, C6, Inter, cartão de crédito comum, dinheiro em espécie...) pelo custo estimado para gastar um valor em dólares no exterior, com IOF e spread.
- **Buscar seguros, contas internacionais ou eSIM** (`travel.kit_viagem_buscar_produtos.get`): Search travel insurance, cards/exchange or eSIM for travellers of any country (pt/es/en/ar; pass nacionalidade/idioma for non-Brazilians). Brazilians (default): Busca seguros viagem, contas/cartões/câmbio ou eSIM/chip internacional por categoria (seguro, cambio, esim), texto livre, uso (europa, eua, america_sul, argentina, ilimitado...) e preço máximo em reais.
- **Melhores para um uso** (`travel.kit_viagem_melhores_para.get`): Seguros, contas ou eSIMs indicados para um uso (europa, eua, america_sul, argentina, ilimitado, intercambio, mochilao, cruzeiro, familia; viagem_curta, morar_fora, enviar_dinheiro...). Para eSIM (categoria esim) com uso europa, eua ou america_sul, ordena pelo preço do pacote de 7 dias ilimitado.
- **Promoções e cupons em vigor** (`travel.kit_viagem_promocoes_em_vigor.get`): Lista as promoções e cupons que estão valendo hoje, cada uma com fim, cupom, preço (quando há), data da conferência e link. Use quando o usuário perguntar por desconto, cupom ou oferta atual.
- **Categorias, usos e destinos** (`travel.kit_viagem_categorias.get`): Lista categorias (seguro, cambio, esim), ids, usos aceitos e destinos cobertos.
