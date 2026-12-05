# City of Allen

Public records and map data published by City of Allen in the United States: NTMWD Water Main, Allen City Boundary, Current Development Projects (Allen, TX).

- **Category:** government
- **Website:** https://gismaps.cityofallen.org/arcgis/rest/services
- **API:** https://gismaps.cityofallen.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Allen

`government.usgis_gismaps_cityof_services.list` · `GET /services` · passed 3/3 live tests, ~70 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gismaps_cityof_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Allen City Boundary (City of Allen)

`government.usgis_gismaps_cityof_top2.get` · `GET /services/ReferenceData/Allen_City_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

Allen City limits and the Allen ETJ (Extra-Territorial Jurisdiction) boundary.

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
  "action": "government.usgis_gismaps_cityof_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Current Development Projects (Allen, TX) (City of Allen)

`government.usgis_gismaps_cityof_top3.get` · `GET /services/CommunityDevelopment/Current_Development_Projects/FeatureServer/0/query` · passed 3/3 live tests, ~1061 ms

This service contains active current development in Allen Texas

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
  "action": "government.usgis_gismaps_cityof_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gismaps.cityofallen.org.

## Not used

- `/services/AllenUtilities/Pressurized_Water_Main/MapServer/2/query`: failed live test: site returned an error

