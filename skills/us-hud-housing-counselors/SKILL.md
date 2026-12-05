# HUD Housing Counseling Agencies

Find HUD-approved housing counselling agencies near a location or in a city.

- **Category:** government
- **Website:** https://data.hud.gov/housing_counseling.html
- **API:** https://data.hud.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Agencies within a distance of a point

`government.us_hud_housing_couns_housing.get` · `GET /Housing_Counselor/searchByLocation` · passed 3/3 live tests, ~84 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `Lat` | yes | number | `38.9` |
| `Long` | yes | number | `-77.03` |
| `Distance` | yes | integer | `3` |
| `RowLimit` | yes | integer | `3` |
| `Services` | no | string |  |
| `Languages` | no | string |  |

Example:

```json
{
  "action": "government.us_hud_housing_couns_housing.get",
  "inputs": {
    "Lat": 38.9,
    "Long": -77.03,
    "Distance": 3,
    "RowLimit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://data.hud.gov.
Forms found: 8 (6 search).

