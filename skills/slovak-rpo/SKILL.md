# Slovak Register of Legal Entities (RPO)

Official Slovak register of legal entities and entrepreneurs: search by name or company number (IČO) and read the full record with addresses, legal form, activities and statutory bodies.

- **Category:** government
- **Website:** https://susrrpo.docs.apiary.io/
- **API:** https://api.statistics.sk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Slovak legal entities by name

`government.slovak_rpo_companies.get` · `GET /rpo/v1/search` · passed 3/3 live tests, ~10381 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `fullName` | yes | string | `"Slovnaft"` |
| `onlyActive` | no | boolean |  |

Example:

```json
{
  "action": "government.slovak_rpo_companies.get",
  "inputs": {
    "fullName": "Slovnaft"
  }
}
```

### Get the full record of a Slovak legal entity

`government.slovak_rpo_companies2.get` · `GET /rpo/v1/entity/{id}` · passed 3/3 live tests, ~497 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `994963` |

Example:

```json
{
  "action": "government.slovak_rpo_companies2.get",
  "inputs": {
    "id": 994963
  }
}
```

## Site map

Crawled 1 page(s) on https://susrrpo.docs.apiary.io.

## Not used

- `/rpo/v1/search`: failed live test: HTTP 429

