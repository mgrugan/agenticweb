# IBGE Brazil Statistics

Official Brazilian statistics from IBGE: the IPCA inflation index and other published tables.

- **Category:** finance
- **Website:** https://servicodados.ibge.gov.br/api/docs/agregados?versao=3
- **API:** https://servicodados.ibge.gov.br
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### What a table contains

`finance.ibge_brazil_statisti_metadata.get` · `GET /api/v3/agregados/{table}/metadados` · passed 3/3 live tests, ~341 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `table` | yes | integer | `1737` |

Example:

```json
{
  "action": "finance.ibge_brazil_statisti_metadata.get",
  "inputs": {
    "table": 1737
  }
}
```

## Site map

Crawled 1 page(s) on https://servicodados.ibge.gov.br.

## Not used

- `/api/v3/agregados/{table}/periodos/{periods}/variaveis/{variable}`: needs too many specific identifiers

