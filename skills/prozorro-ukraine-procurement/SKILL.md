# Prozorro (Ukraine Public Procurement)

Ukraine's open public procurement system: browse the most recently updated government tenders and read the full record of any tender.

- **Category:** business
- **Website:** https://prozorro-api-docs.readthedocs.io/
- **API:** https://public-api.prozorro.gov.ua
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### IDs of the most recently updated tenders

`business.prozorro_ukraine_pro_procurement.list` · `GET /api/2.5/tenders` · passed 3/3 live tests, ~262 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `descending` | yes | integer | `1` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "business.prozorro_ukraine_pro_procurement.list",
  "inputs": {
    "descending": 1,
    "limit": 5
  }
}
```

### Full record of one tender: buyer, items, value, bids and awards

`business.prozorro_ukraine_pro_procurement.get` · `GET /api/2.5/tenders/{tenderId}` · passed 3/3 live tests, ~184 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `tenderId` | yes | string | `"09076ffc415e4d57ad7046aacc91b6e1"` |

Example:

```json
{
  "action": "business.prozorro_ukraine_pro_procurement.get",
  "inputs": {
    "tenderId": "09076ffc415e4d57ad7046aacc91b6e1"
  }
}
```

## Site map

Crawled 3 page(s) on https://prozorro-api-docs.readthedocs.io.
Forms found: 3 (3 search).

