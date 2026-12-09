# Brazilian Federal Senate Open Data

Sitting Brazilian senators and bills before the Senate.

- **Category:** government
- **Website:** https://legis.senado.leg.br/dadosabertos/api-docs/swagger-ui/index.html
- **API:** https://legis.senado.leg.br
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List sitting senators

`government.br_senado_federal_parliament.get` · `GET /dadosabertos/senador/lista/atual.json` · passed 3/3 live tests, ~373 ms

Example:

```json
{
  "action": "government.br_senado_federal_parliament.get",
  "inputs": {}
}
```

### Search Senate bills by type, year and keyword

`government.br_senado_federal_parliament2.get` · `GET /dadosabertos/materia/pesquisa/lista.json` · passed 3/3 live tests, ~2926 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sigla` | yes | string | `"PL"` |
| `ano` | yes | string | `"2025"` |
| `palavraChave` | yes | string | `"energia"` |

Example:

```json
{
  "action": "government.br_senado_federal_parliament2.get",
  "inputs": {
    "sigla": "PL",
    "ano": "2025",
    "palavraChave": "energia"
  }
}
```

## Site map

Crawled 1 page(s) on https://legis.senado.leg.br.

