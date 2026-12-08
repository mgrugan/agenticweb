# HUD eGIS: Census ACS by County

Get HUD's county-level tables of American Community Survey figures (demographics, housing, income).

- **Category:** data
- **Website:** https://egis.hud.gov/arcgis/rest/services/opendata/AcsThematicCounty/MapServer
- **API:** https://egis.hud.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### County demographic figures from the ACS

`data.us_hud_egis_acs_acs.get` · `GET /arcgis/rest/services/opendata/AcsThematicCounty/MapServer/0/query` · passed 3/3 live tests, ~100 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"STATE='10'"` |
| `outFields` | yes | string | `"STATE,COUNTY,B03002EST1,B01001_UNDER17_PCT,B01001_ABOVE64_PCT"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `3` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "data.us_hud_egis_acs_acs.get",
  "inputs": {
    "where": "STATE='10'",
    "outFields": "STATE,COUNTY,B03002EST1,B01001_UNDER17_PCT,B01001_ABOVE64_PCT",
    "returnGeometry": false,
    "resultRecordCount": 3,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://egis.hud.gov.
Forms found: 2 (0 search).

