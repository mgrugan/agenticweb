# Southern California Association of Governments (SCAG)

Public records and map data published by Southern California Association of Governments (SCAG) in the United States: 2019 Regional Land Use Information for Los Angeles County, 2019 Regional Land Use Information for Orange County.

- **Category:** government
- **Website:** https://services5.arcgis.com/vYSHcRQuTn4O8o35/arcgis/rest/services
- **API:** https://services5.arcgis.com/vYSHcRQuTn4O8o35/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Southern California Association of Go…

`government.usgis_southern_calif_services.list` · `GET /services` · passed 3/3 live tests, ~918 ms

List the map data services published by Southern California Association of Governments (SCAG)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_southern_calif_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2019 Regional Land Use Information for Los Angeles County (Southern Californi…

`government.usgis_southern_calif_top1.get` · `GET /services/2019_Regional_Land_Use_Information_for_Los_Angeles_County/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

This is SCAG 2019 Regional Land Use dataset (May 2023 Ver.) developed for the final 2024 Connect SoCal, the 2024-2050 Regional Transportation Plan/Sustainable Communities Strategy (RTP/SCS), including general plan land use, specific plan land use, zoning code, and existing land use at parcel-level (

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
  "action": "government.usgis_southern_calif_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2019 Regional Land Use Information for Orange County (Southern California Ass…

`government.usgis_southern_calif_top2.get` · `GET /services/2019_Regional_Land_Use_Information_for_Orange_County/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

This is SCAG 2019 Regional Land Use dataset (May 2023 Ver.) developed for the final 2024 Connect SoCal, the 2024-2050 Regional Transportation Plan/Sustainable Communities Strategy (RTP/SCS), including general plan land use, specific plan land use, zoning code, and existing land use at parcel-level (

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
  "action": "government.usgis_southern_calif_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Southern California Association of …

`government.usgis_southern_calif_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

Get rows from any data layer published by Southern California Association of Governments (SCAG)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"2019_Regional_Land_Use_Information_for_Los_Angeles_County"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_southern_calif_rows.get",
  "inputs": {
    "service": "2019_Regional_Land_Use_Information_for_Los_Angeles_County",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

