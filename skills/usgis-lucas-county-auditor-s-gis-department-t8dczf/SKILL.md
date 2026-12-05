# Lucas County Auditor's GIS Department

Public records and map data published by Lucas County Auditor's GIS Department in the United States: Lucas County Wards and Precincts, Municipalities and Townships, Forfeited Land Sale 2026.

- **Category:** government
- **Website:** https://services3.arcgis.com/T8dczfwPixv79EgZ/arcgis/rest/services
- **API:** https://services3.arcgis.com/T8dczfwPixv79EgZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lucas County Auditor's GIS Department

`government.usgis_lucas_county_a_services.list` · `GET /services` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lucas_county_a_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lucas County Wards and Precincts (Lucas County Auditor's GIS Department)

`government.usgis_lucas_county_a_top1.get` · `GET /services/Lucas_County_Wards_and_Precincts/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

2025 Lucas County Wards and Precincts symbolized by Municipality. Villages and Townships were grouped together. Cities are symbolized individually.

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
  "action": "government.usgis_lucas_county_a_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Municipalities and Townships (Lucas County Auditor's GIS Department)

`government.usgis_lucas_county_a_top2.get` · `GET /services/Municipalities_and_Townships/FeatureServer/1/query` · passed 3/3 live tests, ~89 ms

Lucas County Municipalities (Cities and Villages) and Townships. These boundaries are maintained by the Engineer's Tax Map Department, and hosted in the Auditor's geodatabase Cadastre dataset.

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
  "action": "government.usgis_lucas_county_a_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Forfeited Land Sale 2026 (Lucas County Auditor's GIS Department)

`government.usgis_lucas_county_a_top3.get` · `GET /services/Forfeited_Land_Sale_2026/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

Parcels that will be involved in the 2026 Forfeited Land Sale.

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
  "action": "government.usgis_lucas_county_a_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Lucas County Auditor's GIS Department

`government.usgis_lucas_county_a_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Lucas_County_Wards_and_Precincts"` |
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
  "action": "government.usgis_lucas_county_a_rows.get",
  "inputs": {
    "service": "Lucas_County_Wards_and_Precincts",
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

