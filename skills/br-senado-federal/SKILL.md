# Brazilian Federal Senate Open Data

Sitting Brazilian senators and bills before the Senate.

- **Category:** government
- **Website:** https://legis.senado.leg.br/dadosabertos/api-docs/swagger-ui/index.html
- **API:** https://legis.senado.leg.br
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### List sitting senators

`government.br_senado_federal_parliament.get` · `GET /dadosabertos/senador/lista/atual.json` · passed 3/3 live tests, ~465 ms

Example:

```json
{
  "action": "government.br_senado_federal_parliament.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://legis.senado.leg.br.

## Not used

- `/dadosabertos/materia/pesquisa/lista.json`: failed live test: HTTP 400

