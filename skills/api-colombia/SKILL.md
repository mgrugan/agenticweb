# API Colombia

Reference lists for Colombia: departments and cities with population and area, for cleaning location fields.

- **Category:** places
- **Website:** https://api-colombia.com/
- **API:** https://api-colombia.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### List Colombian departments

`places.api_colombia_reference.get` · `GET /api/v1/Department` · passed 3/3 live tests, ~115 ms

Example:

```json
{
  "action": "places.api_colombia_reference.get",
  "inputs": {}
}
```

### Find Colombian cities by name

`places.api_colombia_reference.search` · `GET /api/v1/City/search/{keyword}` · passed 3/3 live tests, ~124 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keyword` | yes | string | `"medellin"` |

Example:

```json
{
  "action": "places.api_colombia_reference.search",
  "inputs": {
    "keyword": "medellin"
  }
}
```

## Site map

Crawled 3 page(s) on https://api-colombia.com.

