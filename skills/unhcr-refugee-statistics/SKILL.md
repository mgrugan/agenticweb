# UNHCR Refugee Population Statistics

Counts of refugees, asylum seekers and displaced people by year, country of origin and country of asylum.

- **Category:** data
- **Website:** https://api.unhcr.org/docs/refugee-statistics.html
- **API:** https://api.unhcr.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List countries with their UNHCR and ISO codes

`data.unhcr_refugee_statis_reference.list` · `GET /population/v1/countries/` · passed 3/3 live tests, ~301 ms

Example:

```json
{
  "action": "data.unhcr_refugee_statis_reference.list",
  "inputs": {}
}
```

### Get displaced population totals by year and country

`data.unhcr_refugee_statis_population.get` · `GET /population/v1/population/` · passed 3/3 live tests, ~205 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | integer | `2023` |
| `coo` | no | string |  |
| `coa` | no | string |  |
| `cf_type` | no | string |  |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "data.unhcr_refugee_statis_population.get",
  "inputs": {
    "year": 2023,
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://api.unhcr.org.
Forms found: 2 (0 search).

