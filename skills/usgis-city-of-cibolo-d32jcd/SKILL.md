# City of Cibolo

Public records and map data published by City of Cibolo in the United States: City of Cibolo Jurisdiction, Current Development Projects (view), Non-annexation Agreement Area.

- **Category:** government
- **Website:** https://services3.arcgis.com/D32JCd9p0r1BYMwd/arcgis/rest/services
- **API:** https://services3.arcgis.com/D32JCd9p0r1BYMwd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Cibolo

`government.usgis_city_of_cibolo_services.list` · `GET /services` · passed 3/3 live tests, ~147 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_cibolo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Cibolo Jurisdiction (City of Cibolo)

`government.usgis_city_of_cibolo_top1.get` · `GET /services/CiboloCityLimits/FeatureServer/30/query` · passed 3/3 live tests, ~84 ms

The City of Cibolo updates this city limit file an average of 1-3 business days after an annexation ordinance or other boundary change ordinance is approved by...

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
  "action": "government.usgis_city_of_cibolo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Current Development Projects (view) (City of Cibolo)

`government.usgis_city_of_cibolo_top2.get` · `GET /services/Current_Dev_Proj_Read_Only/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

This layer holds the point features for the Current Development mapping application, and allows editing of the main hosted feature layer in ArcPro.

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
  "action": "government.usgis_city_of_cibolo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Non-annexation Agreement Area (City of Cibolo)

`government.usgis_city_of_cibolo_top3.get` · `GET /services/NonannexationArea/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

These polygons represent properties that have active non-annexation agreements as of last update.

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
  "action": "government.usgis_city_of_cibolo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Cibolo

`government.usgis_city_of_cibolo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CiboloCityLimits"` |
| `layer` | yes | integer | `30` |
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
  "action": "government.usgis_city_of_cibolo_rows.get",
  "inputs": {
    "service": "CiboloCityLimits",
    "layer": 30,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

