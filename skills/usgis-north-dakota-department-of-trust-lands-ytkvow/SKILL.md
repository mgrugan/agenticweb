# North Dakota Department of Trust Lands

Public records and map data published by North Dakota Department of Trust Lands in the United States: Sections, Surface Tracts, Surface 2024.

- **Category:** government
- **Website:** https://services3.arcgis.com/YTkVow9ajJ6JOd5G/arcgis/rest/services
- **API:** https://services3.arcgis.com/YTkVow9ajJ6JOd5G/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by North Dakota Department of Trust Lands

`government.usgis_north_dakota_d_services.list` · `GET /services` · passed 3/3 live tests, ~209 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_north_dakota_d_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Sections (North Dakota Department of Trust Lands)

`government.usgis_north_dakota_d_top1.get` · `GET /services/Sections/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Sections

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
  "action": "government.usgis_north_dakota_d_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Surface Tracts (North Dakota Department of Trust Lands)

`government.usgis_north_dakota_d_top2.get` · `GET /services/Surface_Tracts_3_30_2021/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

This data is maintained by the North Dakota Department of Trust Lands for public viewing of surface acreage. Lessee and public access are current as of January 10, 2022.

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
  "action": "government.usgis_north_dakota_d_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Surface 2024 (North Dakota Department of Trust Lands)

`government.usgis_north_dakota_d_top3.get` · `GET /services/Surface_2024/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

This data is maintained by the North Dakota Department of Trust Lands for public viewing of surface acreage.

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
  "action": "government.usgis_north_dakota_d_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by North Dakota Department of Trust Lands

`government.usgis_north_dakota_d_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~42 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Sections"` |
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
  "action": "government.usgis_north_dakota_d_rows.get",
  "inputs": {
    "service": "Sections",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

