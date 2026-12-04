# Banco Central do Brasil Series

Official Brazilian time series from the central bank: the Selic policy rate, the dollar rate, inflation and thousands more, looked up by series number.

- **Category:** finance
- **Website:** https://dadosabertos.bcb.gov.br/dataset/432-taxa-de-juros---meta-selic-definida-pelo-copom
- **API:** https://api.bcb.gov.br
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Most recent values of a series

`finance.bcb_brazil_series_series.get` · `GET /dados/serie/bcdata.sgs.{code}/dados/ultimos/{count}` · passed 3/3 live tests, ~223 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | integer | `432` |
| `count` | yes | integer | `5` |
| `formato` | yes | string | `"json"` |

Example:

```json
{
  "action": "finance.bcb_brazil_series_series.get",
  "inputs": {
    "code": 432,
    "count": 5,
    "formato": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://dadosabertos.bcb.gov.br.
Forms found: 3 (2 search).

