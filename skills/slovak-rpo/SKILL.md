# Slovak Register of Legal Entities (RPO)

Official Slovak register of legal entities and entrepreneurs: search by name or company number (IČO) and read the full record with addresses, legal form, activities and statutory bodies.

- **Category:** government
- **Website:** https://susrrpo.docs.apiary.io/
- **API:** https://api.statistics.sk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find a Slovak legal entity by company number

`government.slovak_rpo_companies.get` · `GET /rpo/v1/search` · passed 3/3 live tests, ~2080 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `identifier` | yes | string | `"35829052"` |
| `onlyActive` | no | boolean |  |

Example:

```json
{
  "action": "government.slovak_rpo_companies.get",
  "inputs": {
    "identifier": "35829052"
  }
}
```

## Site map

Crawled 1 page(s) on https://susrrpo.docs.apiary.io.

## Not used

- `/rpo/v1/search`: failed live test: HTTP 503
- `/rpo/v1/entity/{id}`: failed live test: HTTP 503

