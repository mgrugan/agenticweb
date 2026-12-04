# Houses of the Oireachtas

Irish parliament data: bills and acts with status, year and links to the text, for tracking Finance Acts and other legislation.

- **Category:** government
- **Website:** https://api.oireachtas.ie/
- **API:** https://api.oireachtas.ie
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List Irish bills and acts

`government.oireachtas_api_law.get` · `GET /v1/legislation` · passed 3/3 live tests, ~124 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `3` |
| `bill_status` | no | string |  |
| `bill_year` | no | integer |  |

Example:

```json
{
  "action": "government.oireachtas_api_law.get",
  "inputs": {
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://api.oireachtas.ie.

