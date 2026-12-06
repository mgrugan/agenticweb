# St. Louis County, Missouri Parcels

St. Louis County assessor parcels: owner, address, tax code, appraised land and improvement value, total assessment, class and school district.

- **Category:** government
- **Website:** https://data.stlouisco.com/
- **API:** https://maps.stlouisco.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find St. Louis County parcels

`government.us_st_louis_county_m_property_tax.get` · `GET /hosting/rest/services/Maps/AGS_Parcels/MapServer/0/query` · passed 3/3 live tests, ~254 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"LOCATOR='10D530140'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_st_louis_county_m_property_tax.get",
  "inputs": {
    "where": "LOCATOR='10D530140'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.stlouisco.com.

