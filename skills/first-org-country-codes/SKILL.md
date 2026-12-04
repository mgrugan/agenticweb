# FIRST.org Country Codes

List or search ISO 3166 two-letter country codes with country name and world region.

- **Category:** data
- **Website:** https://api.first.org/#Countries
- **API:** https://api.first.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search ISO country codes by name or region

`data.first_country_codes_countries.search` · `GET /data/v1/countries` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `region` | no | string |  |
| `limit` | yes | integer | `10` |

Example:

```json
{
  "action": "data.first_country_codes_countries.search",
  "inputs": {
    "limit": 10
  }
}
```

## Site map

Crawled 3 page(s) on https://api.first.org.

