# Faro · Imóveis de Alto Padrão

Imóveis de alto padrão em São Paulo e Alphaville, com oportunidades de preço. Por André Prazeres.

Hosted MCP server `https://andreprazeresimoveis.com.br/mcp`, listed in the official MCP registry as `br.com.andreprazeresimoveis/faro`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Comparar casas em Alphaville** (`tools.faro_mostrar_casas_faro.get`): Mostra cartões de casas à venda em um residencial. Use buscar_imoveis para outros locais ou tipos. Vagas são totais, sem garantia de subsolo.
- **Buscar imóveis de alto padrão** (`tools.faro_buscar_imoveis.get`): Busca imóveis à venda (anúncios ativos da Coelho da Fonseca) no portfólio de André Prazeres, associado à Coelho da Fonseca: casas em condomínio em Alphaville e Tamboré, apartamentos e casas em São Paulo, praia, campo, lançamentos e exterior. Use para perguntas como 'casa em Alphaville com 4 suítes até R$ 5 milhões'.
- **Oportunidades farejadas** (`tools.faro_oportunidades_do_faro.get`): Lista os imóveis que o Faro farejou: valor por m² bem abaixo da mediana de imóveis parecidos do mesmo condomínio ou bairro, com a conta completa (R$/m² do imóvel, mediana, tamanho da amostra, confiança) e a Nota do Faro (0 a 100, 5 dimensões). Use para 'oportunidades abaixo do valor de mercado em Alphaville'.
- **Lançamentos de Alphaville** (`tools.faro_lancamentos_alphaville.get`): Os lançamentos de apartamentos de alto padrão em Alphaville com curadoria do André (metragem, suítes, entrega, preço inicial, lazer, distância de escola e hospital, perfil indicado).
- **Falar com o André Prazeres** (`tools.faro_falar_com_andre.get`): Contato de André Prazeres, associado à Coelho da Fonseca, para visita, tabela, disponibilidade ou para anunciar um imóvel. Devolve o link de WhatsApp com a mensagem pronta (o usuário é quem envia).
