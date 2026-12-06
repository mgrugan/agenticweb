# UNESCO Institute for Statistics

Official education figures for every country: completion and literacy rates, pupils per teacher, enrolment, spending and other Sustainable Development Goal 4 measures.

- **Category:** data
- **Website:** https://api.uis.unesco.org/api/public/documentation/
- **API:** https://api.uis.unesco.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the countries and regions with their codes

`data.unesco_uis_education_countries.list` · `GET /api/public/definitions/geounits` · passed 3/3 live tests, ~25 ms

Example:

```json
{
  "action": "data.unesco_uis_education_countries.list",
  "inputs": {}
}
```

### See which data release is current and when it was published

`data.unesco_uis_education_statistics.get` · `GET /api/public/versions/default` · passed 3/3 live tests, ~14 ms

Example:

```json
{
  "action": "data.unesco_uis_education_statistics.get",
  "inputs": {}
}
```

### Get yearly values of an education indicator for a country

`data.unesco_uis_education_statistics.list` · `GET /api/public/data/indicators` · passed 3/3 live tests, ~15 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `indicator` | yes | string | `"CR.1"` |
| `geoUnit` | yes | string | `"KEN"` |
| `start` | no | integer |  |
| `end` | no | integer |  |

Example:

```json
{
  "action": "data.unesco_uis_education_statistics.list",
  "inputs": {
    "indicator": "CR.1",
    "geoUnit": "KEN"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.uis.unesco.org.

