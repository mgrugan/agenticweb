# Real Seguro Viagem

Travel insurance (seguro viagem) for trips from Brazil: quotes, plans and payment link.

Hosted MCP server `https://mcp.seguroviagem.srv.br/mcp`, listed in the official MCP registry as `br.srv.seguroviagem/seguro-viagem`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar destino** (`travel.seguro_viagem_buscar_destino.get`): Procura um destino de viagem e devolve o `slug` que as outras tools esperam. Args: termo: País ou região procurada, em português (ex.: "Portugal", "Europa"). Sem ele vem a lista inteira, com cerca de 200 destinos. Returns: `resultados`, uma lista de destinos com `slug` e `pais`. Lista vazia vem com `orientacao`. Ou `erro`.
- **Condições gerais da seguradora** (`travel.seguro_viagem_condicoes_gerais.get`): Devolve o link das condições gerais (o contrato) de uma seguradora. Args: seguradora: Nome da seguradora. Vazio lista as seguradoras disponíveis. Returns: `seguradora`, `condicoes_gerais_url` e, quando cadastrado, `registro_susep`. Vazio, `seguradoras`. Ou `erro`.
- **Cupom em destaque no site** (`travel.seguro_viagem_buscar_promocode_site.get`): Devolve o cupom de desconto em destaque no site da Real, quando há um ativo. Passe o cupom em `promocode` de `buscar_planos` e de `selecionar_plano`. Returns: `codigo`, `descricao`, `desconto` (`valor` e `tipo`: percentual ou reais), `desconto_extra_pix_boleto` (somado ao cupom quando paga no PIX ou boleto, já incluído em `preco_em_pix`) e `valido_ate`. Ou `disponivel` falso. Ou `erro`.
- **Contato da seguradora do SOAPEX** (`travel.seguro_viagem_buscar_contato_seguradora_so.get`): Canais da seguradora do SOAPEX, para quem precisa acionar o seguro no Chile. Returns: `seguradora`, `telefone`, `whatsapp` e `contato_emergencia`, cada um só quando está cadastrado. Ou `erro`.
