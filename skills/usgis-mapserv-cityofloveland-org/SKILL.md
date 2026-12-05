# Loveland IT-GIS

Public records and map data published by Loveland IT-GIS in the United States: Loveland City Limits 3D, Loveland Address Points, Loveland Subdivision Plats and Annexations.

- **Category:** government
- **Website:** https://mapserv.cityofloveland.org/arcgis/rest/services
- **API:** https://mapserv.cityofloveland.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Loveland IT-GIS

`government.usgis_mapserv_cityof_services.list` · `GET /services` · passed 3/3 live tests, ~56 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mapserv_cityof_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Loveland City Limits 3D (Loveland IT-GIS)

`government.usgis_mapserv_cityof_top1.get` · `GET /services/layers/CityLimits/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Loveland, Colorado City Limits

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
  "action": "government.usgis_mapserv_cityof_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Loveland Address Points (Loveland IT-GIS)

`government.usgis_mapserv_cityof_top2.get` · `GET /services/layers/Addresses_Public/FeatureServer/0/query` · passed 3/3 live tests, ~278 ms

Public address points for the City of Loveland, Colorado, designed for display and reference in civic and GIS applications.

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
  "action": "government.usgis_mapserv_cityof_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Loveland Subdivision Plats and Annexations (Loveland IT-GIS)

`government.usgis_mapserv_cityof_top3.get` · `GET /services/layers/SubdivisionsAnnexations/FeatureServer/0/query` · passed 3/3 live tests, ~124 ms

Subdivision and annexation records for the City of Loveland, Colorado, including mapped areas, approval details, and related document references.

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
  "action": "government.usgis_mapserv_cityof_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mapserv.cityofloveland.org.

