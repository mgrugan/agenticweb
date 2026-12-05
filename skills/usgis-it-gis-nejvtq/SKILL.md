# IT-GIS

Public records and map data published by IT-GIS in the United States: COVID 19 DuPage, DuPage County Boundary, TWP SEC QSEC HQSEC IDs AGOL.

- **Category:** government
- **Website:** https://services.arcgis.com/neJvtQ4PXvnQ86MJ/arcgis/rest/services
- **API:** https://services.arcgis.com/neJvtQ4PXvnQ86MJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by IT-GIS

`government.usgis_it_gis_nejvtq_services.list` · `GET /services` · passed 3/3 live tests, ~674 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_it_gis_nejvtq_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### COVID 19 DuPage (IT-GIS)

`government.usgis_it_gis_nejvtq_top1.get` · `GET /services/COVID_19_DuPage/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

COVID-19 Data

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
  "action": "government.usgis_it_gis_nejvtq_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DuPage County Boundary (IT-GIS)

`government.usgis_it_gis_nejvtq_top2.get` · `GET /services/County/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

DuPage County, IL boundary.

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
  "action": "government.usgis_it_gis_nejvtq_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TWP SEC QSEC HQSEC IDs AGOL (IT-GIS)

`government.usgis_it_gis_nejvtq_top3.get` · `GET /services/TWP_SEC_QSEC_HQSEC_IDs_AGOL/FeatureServer/1/query` · passed 3/3 live tests, ~91 ms

TWP SEC QSEC HQSEC IDs AGOL, published by IT-GIS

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
  "action": "government.usgis_it_gis_nejvtq_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by IT-GIS

`government.usgis_it_gis_nejvtq_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~101 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"COVID_19_DuPage"` |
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
  "action": "government.usgis_it_gis_nejvtq_rows.get",
  "inputs": {
    "service": "COVID_19_DuPage",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

