# F Roberg Village of Ashwaubenon

Public records and map data published by F Roberg Village of Ashwaubenon in the United States: ZoningDistricts, InfrastructureProjects VIEW.

- **Category:** government
- **Website:** https://services3.arcgis.com/K1ZJOhstdXxW7Uqd/arcgis/rest/services
- **API:** https://services3.arcgis.com/K1ZJOhstdXxW7Uqd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by F Roberg Village of Ashwaubenon

`government.usgis_f_roberg_villa_services.list` · `GET /services` · passed 3/3 live tests, ~106 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_f_roberg_villa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ZoningDistricts (F Roberg Village of Ashwaubenon)

`government.usgis_f_roberg_villa_top1.get` · `GET /services/ZoningDistricts/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Zoning Overlay Districts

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
  "action": "government.usgis_f_roberg_villa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### InfrastructureProjects VIEW (F Roberg Village of Ashwaubenon)

`government.usgis_f_roberg_villa_top2.get` · `GET /services/InfrastructureProjects_VIEW_LAYER/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

A feature layer of Infrastructure projects identified by project leads responsible for maintenance and improvement of public infrastructure.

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
  "action": "government.usgis_f_roberg_villa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by F Roberg Village of Ashwaubenon

`government.usgis_f_roberg_villa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ZoningDistricts"` |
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
  "action": "government.usgis_f_roberg_villa_rows.get",
  "inputs": {
    "service": "ZoningDistricts",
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

