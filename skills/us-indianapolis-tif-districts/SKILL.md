# Indianapolis TIF Districts

Indianapolis tax increment financing districts: name, type, status, base year and assessed value, increment value and expiry year.

- **Category:** government
- **Website:** https://data.indy.gov/
- **API:** https://gis.indy.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find TIF districts

`government.us_indianapolis_tif_tax_incentives.get` · `GET /server/rest/services/OpenData/OpenData_PlanningZoning/MapServer/15/query` · passed 3/3 live tests, ~173 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"TIF_NAME='HARDING STREET ALLOCATION AREA'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_indianapolis_tif_tax_incentives.get",
  "inputs": {
    "where": "TIF_NAME='HARDING STREET ALLOCATION AREA'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.indy.gov.

