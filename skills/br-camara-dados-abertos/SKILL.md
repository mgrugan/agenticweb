# Brazil Chamber of Deputies Open Data

List members of Brazil's Chamber of Deputies with party and state.

- **Category:** government
- **Website:** https://dadosabertos.camara.leg.br/swagger/api.html
- **API:** https://dadosabertos.camara.leg.br
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List deputies

`government.br_camara_dados_aber_brazil.list` · `GET /api/v2/deputados` · passed 3/3 live tests, ~1278 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `itens` | yes | integer | `3` |
| `siglaUf` | no | string |  |

Example:

```json
{
  "action": "government.br_camara_dados_aber_brazil.list",
  "inputs": {
    "itens": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://dadosabertos.camara.leg.br.

