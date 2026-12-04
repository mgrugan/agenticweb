# Slovak Register of Legal Entities (RPO)

Official Slovak register of legal entities and entrepreneurs: search by name or company number (IČO) and read the full record with addresses, legal form, activities and statutory bodies.

- **Category:** government
- **Website:** https://susrrpo.docs.apiary.io/
- **API:** https://api.statistics.sk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the full record of a Slovak legal entity

`government.slovak_rpo_companies.get` · `GET /rpo/v1/entity/{id}` · passed 3/3 live tests, ~209 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `994963` |

Example:

```json
{
  "action": "government.slovak_rpo_companies.get",
  "inputs": {
    "id": 994963
  }
}
```

## Site map

Crawled 1 page(s) on https://susrrpo.docs.apiary.io.

## Not used

- `/rpo/v1/search`: failed live test: HTTP 429
- `/rpo/v1/search`: failed live test: HTTP 429

