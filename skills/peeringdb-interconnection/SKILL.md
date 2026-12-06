# PeeringDB

Look up internet exchanges and networks: where operators interconnect, by country or network number.

- **Category:** developer
- **Website:** https://docs.peeringdb.com/api_specs/
- **API:** https://www.peeringdb.com
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Internet exchanges in a country

`developer.peeringdb_interconne_internet.get` · `GET /api/ix` · passed 3/3 live tests, ~142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country` | yes | string | `"US"` |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "developer.peeringdb_interconne_internet.get",
  "inputs": {
    "country": "US",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.peeringdb.com.
Forms found: 3 (0 search).

## Not used

- `/api/net`: failed live test: HTTP 429

