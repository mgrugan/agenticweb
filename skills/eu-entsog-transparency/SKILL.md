# ENTSOG Transparency Platform (European gas)

List European gas transmission system operators from the official transparency platform.

- **Category:** science
- **Website:** https://transparency.entsog.eu/api/archiveDirectories/8/api-manual/TP_REG715_Documentation_TP_API%20-%20v2.1.pdf
- **API:** https://transparency.entsog.eu
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Gas transmission operators

`science.eu_entsog_transparen_gas.list` · `GET /api/v1/operators` · passed 3/3 live tests, ~415 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "science.eu_entsog_transparen_gas.list",
  "inputs": {
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://transparency.entsog.eu.

