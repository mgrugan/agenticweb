# Ipeadata (Brazil economic series)

Get the description, unit and source of a Brazilian economic time series from the Ipea research institute.

- **Category:** finance
- **Website:** https://www.ipeadata.gov.br/api/
- **API:** https://www.ipeadata.gov.br
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Metadata for a series

`finance.br_ipeadata_brazil.get` · `GET /api/odata4/Metadados('{code}')` · passed 3/3 live tests, ~1759 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"BM12_TJOVER12"` |

Example:

```json
{
  "action": "finance.br_ipeadata_brazil.get",
  "inputs": {
    "code": "BM12_TJOVER12"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.ipeadata.gov.br.

