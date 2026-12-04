# IBGE SIDRA

Brazilian official statistics tables. Read the IPCA consumer price index (index number and monthly change) for a month.

- **Category:** data
- **Website:** https://apisidra.ibge.gov.br/home/ajuda
- **API:** https://apisidra.ibge.gov.br
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### IPCA consumer price index for Brazil

`data.ibge_sidra_inflation.get` · `GET /values/t/1737/n1/all/v/{variable}/p/{period}` · passed 3/3 live tests, ~204 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `variable` | yes | string | `"63"` |
| `period` | yes | string | `"202401"` |

Example:

```json
{
  "action": "data.ibge_sidra_inflation.get",
  "inputs": {
    "variable": "63",
    "period": "202401"
  }
}
```

## Site map

Crawled 1 page(s) on https://apisidra.ibge.gov.br.

