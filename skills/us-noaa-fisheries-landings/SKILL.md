# NOAA Fisheries Landings (FOSS)

Look up US commercial fish landings by species, state and year (pounds and dollars).

- **Category:** science
- **Website:** https://www.fisheries.noaa.gov/foss
- **API:** https://apps-st.fisheries.noaa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Commercial landings records

`science.us_noaa_fisheries_la_fisheries.list` · `GET /ods/foss/landings/` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `3` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "science.us_noaa_fisheries_la_fisheries.list",
  "inputs": {
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://www.fisheries.noaa.gov.

