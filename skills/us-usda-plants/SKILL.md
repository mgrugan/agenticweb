# USDA PLANTS Database

Look up US plants and crops by name or USDA symbol: classification, native status and characteristics.

- **Category:** science
- **Website:** https://plants.usda.gov/
- **API:** https://plantsservices.sc.egov.usda.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search plants by common or scientific name

`science.us_usda_plants_plants.get` · `GET /api/PlantSearch` · passed 3/3 live tests, ~1140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `searchText` | yes | string | `"maple"` |

Example:

```json
{
  "action": "science.us_usda_plants_plants.get",
  "inputs": {
    "searchText": "maple"
  }
}
```

### Plant profile by USDA symbol

`science.us_usda_plants_plants2.get` · `GET /api/PlantProfile` · passed 3/3 live tests, ~248 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"ABBA"` |

Example:

```json
{
  "action": "science.us_usda_plants_plants2.get",
  "inputs": {
    "symbol": "ABBA"
  }
}
```

## Site map

Crawled 0 page(s) on https://plants.usda.gov.

