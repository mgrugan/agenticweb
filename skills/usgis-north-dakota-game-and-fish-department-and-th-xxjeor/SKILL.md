# North Dakota Game and Fish Department and the ND GIS Hub

Public records and map data published by North Dakota Game and Fish Department and the ND GIS Hub in the United States: Epizootic Hemorrhagic Disease Reports, North Dakota Mask, ANSlakes.

- **Category:** government
- **Website:** https://services5.arcgis.com/XxjEOrgRRZ0iEKL7/arcgis/rest/services
- **API:** https://services5.arcgis.com/XxjEOrgRRZ0iEKL7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by North Dakota Game and Fish Department…

`government.usgis_north_dakota_g_services.list` · `GET /services` · passed 3/3 live tests, ~173 ms

List the map data services published by North Dakota Game and Fish Department and the ND GIS Hub

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_north_dakota_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Epizootic Hemorrhagic Disease Reports (North Dakota Game and Fish Department …

`government.usgis_north_dakota_g_top1.get` · `GET /services/EHD_Reports/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

Epizootic hemorrhagic disease reports for North Dakota wildlife, including sample records, species information, locations, and test results.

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
  "action": "government.usgis_north_dakota_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### North Dakota Mask (North Dakota Game and Fish Department and the ND GIS Hub)

`government.usgis_north_dakota_g_top2.get` · `GET /services/Mask/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

A polygon mask layer for North Dakota with boundary and area attributes for mapping and spatial filtering.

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
  "action": "government.usgis_north_dakota_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by North Dakota Game and Fish Departme…

`government.usgis_north_dakota_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~44 ms

Get rows from any data layer published by North Dakota Game and Fish Department and the ND GIS Hub

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"EHD_Reports"` |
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
  "action": "government.usgis_north_dakota_g_rows.get",
  "inputs": {
    "service": "EHD_Reports",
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

## Not used

- `/services/ANSlakes/FeatureServer/0/query`: failed live test: site returned an error

