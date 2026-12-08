# Malaysia Open Data (data.gov.my)

Malaysian official data tables: daily exchange rates of the ringgit, the consumer price index and many more.

- **Category:** government
- **Website:** https://developer.data.gov.my/
- **API:** https://api.data.gov.my
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Read rows of a Malaysian official dataset

`government.malaysia_open_data_data.get` · `GET /data-catalogue/` · passed 3/3 live tests, ~3559 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"exchangerates"` |
| `limit` | yes | integer | `3` |
| `sort` | no | string |  |

Example:

```json
{
  "action": "government.malaysia_open_data_data.get",
  "inputs": {
    "id": "exchangerates",
    "limit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://developer.data.gov.my.

