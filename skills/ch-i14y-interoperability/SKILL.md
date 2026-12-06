# Swiss I14Y Interoperability Platform

Browse the Swiss federal catalogue of code lists and data concepts used across government.

- **Category:** data
- **Website:** https://www.i14y.admin.ch/en/home
- **API:** https://api.i14y.admin.ch
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List concepts and code lists

`data.ch_i14y_interoperabi_switzerland.list` · `GET /api/public/v1/concepts` · passed 3/3 live tests, ~881 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | yes | integer | `1` |
| `pageSize` | yes | integer | `3` |

Example:

```json
{
  "action": "data.ch_i14y_interoperabi_switzerland.list",
  "inputs": {
    "page": 1,
    "pageSize": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://www.i14y.admin.ch.

