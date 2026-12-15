# Dominican Republic Public Contracts (DGCP)

Dominican Republic government contracts from the public procurement office: buyer, supplier, amount and dates.

- **Category:** government
- **Website:** https://datosabiertos.dgcp.gob.do/api-dgcp/v1/docs
- **API:** https://datosabiertos.dgcp.gob.do
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List public contracts

`government.dominican_republic_d_procurement.list` · `GET /api-dgcp/v1/contratos` · passed 3/3 live tests, ~3410 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | yes | integer | `1` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "government.dominican_republic_d_procurement.list",
  "inputs": {
    "page": 1,
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://datosabiertos.dgcp.gob.do.

