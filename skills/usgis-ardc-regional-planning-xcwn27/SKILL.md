# ARDC Regional Planning

Public records and map data published by ARDC Regional Planning in the United States: Mille Lacs Data WFL1, Historic Mine Tour Map WFL1, Points of Interest WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/XcwN27e6wZ49zF8i/arcgis/rest/services
- **API:** https://services1.arcgis.com/XcwN27e6wZ49zF8i/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ARDC Regional Planning

`government.usgis_ardc_regional_services.list` · `GET /services` · passed 3/3 live tests, ~367 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ardc_regional_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Mille Lacs Data WFL1 (ARDC Regional Planning)

`government.usgis_ardc_regional_top1.get` · `GET /services/Mille_Lacs_Data_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~215 ms

A web map containing data for the Mille Lacs Scenic Drive project.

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
  "action": "government.usgis_ardc_regional_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Historic Mine Tour Map WFL1 (ARDC Regional Planning)

`government.usgis_ardc_regional_top2.get` · `GET /services/Historic_Mine_Tour_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~135 ms

Overarching Map for the Historic Mines Tour. Comprised of all POIs, Communities, Mines, and Reclamation Projects.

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
  "action": "government.usgis_ardc_regional_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Points of Interest WFL1 (ARDC Regional Planning)

`government.usgis_ardc_regional_top3.get` · `GET /services/Points_of_Interest_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~139 ms

Points of Interest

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
  "action": "government.usgis_ardc_regional_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ARDC Regional Planning

`government.usgis_ardc_regional_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Mille_Lacs_Data_WFL1"` |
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
  "action": "government.usgis_ardc_regional_rows.get",
  "inputs": {
    "service": "Mille_Lacs_Data_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

