# Orange County GIS

Public records and map data published by Orange County GIS in the United States: ConservationEasements 04 2025, Orange County Tax Parcels, Conservation Easements.

- **Category:** government
- **Website:** https://gis.orangecountyva.gov/arcgis/rest/services
- **API:** https://gis.orangecountyva.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Orange County GIS

`government.usgis_gis_orangecoun_services.list` · `GET /services` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_orangecoun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ConservationEasements 04 2025 (Orange County GIS)

`government.usgis_gis_orangecoun_top1.get` · `GET /services/OrangeGIS/ConservationEasements_04_2025/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

Conservation Easements for Orange County that were downloaded from the state DNR April of 2025

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_orangecoun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Orange County Tax Parcels (Orange County GIS)

`government.usgis_gis_orangecoun_top2.get` · `GET /services/WebLogistics/Orange_WL_Concise/MapServer/1/query` · passed 3/3 live tests, ~507 ms

Parcel-based property and assessment information for Orange County, Virginia, including ownership, address, zoning, valuation, acreage, and sales details.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_orangecoun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.orangecountyva.gov.

## Not used

- `/services/OpenData/Administrative/MapServer/0/query`: failed live test: timeout

