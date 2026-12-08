# Slovak Register of Legal Entities (RPO)

Official Slovak register of legal entities and entrepreneurs: search by name or company number (IČO) and read the full record with addresses, legal form, activities and statutory bodies.

- **Category:** government
- **Website:** https://susrrpo.docs.apiary.io/
- **API:** https://api.statistics.sk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find a Slovak legal entity by company number

`government.slovak_rpo_companies.get` · `GET /rpo/v1/search` · passed 3/3 live tests, ~578 ms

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

### Search Slovak legal entities by name

`government.slovak_rpo_companies2.get` · `GET /rpo/v1/search` · passed 3/3 live tests, ~2981 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `fullName` | yes | string | `"Slovnaft"` |
| `onlyActive` | no | boolean |  |

Example:

```json
{
  "action": "government.slovak_rpo_companies2.get",
  "inputs": {
    "fullName": "Slovnaft"
  }
}
```

### Get the full record of a Slovak legal entity

`government.slovak_rpo_companies3.get` · `GET /rpo/v1/entity/{id}` · passed 3/3 live tests, ~240 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `994963` |

Example:

```json
{
  "action": "government.slovak_rpo_companies3.get",
  "inputs": {
    "id": 994963
  }
}
```

## Site map

Crawled 1 page(s) on https://susrrpo.docs.apiary.io.

