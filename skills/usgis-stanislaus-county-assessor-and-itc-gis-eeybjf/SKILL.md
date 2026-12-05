# Stanislaus County Assessor and ITC GIS

Public records and map data published by Stanislaus County Assessor and ITC GIS in the United States: Public Parcels, Township and Range AGOL, Municipal Advisory Council.

- **Category:** government
- **Website:** https://services.arcgis.com/EeYBJFxLdUojipYa/arcgis/rest/services
- **API:** https://services.arcgis.com/EeYBJFxLdUojipYa/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Stanislaus County Assessor and ITC GIS

`government.usgis_stanislaus_cou_services.list` · `GET /services` · passed 3/3 live tests, ~273 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_stanislaus_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public Parcels (Stanislaus County Assessor and ITC GIS)

`government.usgis_stanislaus_cou_top1.get` · `GET /services/Public_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

Parcels Hosted for AGOL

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
  "action": "government.usgis_stanislaus_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Township and Range AGOL (Stanislaus County Assessor and ITC GIS)

`government.usgis_stanislaus_cou_top2.get` · `GET /services/Township_and_Range_AGOL/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

Township and Range AGOL, published by Stanislaus County Assessor and ITC GIS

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
  "action": "government.usgis_stanislaus_cou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Municipal Advisory Council (Stanislaus County Assessor and ITC GIS)

`government.usgis_stanislaus_cou_top3.get` · `GET /services/Municipal_Advisory_Council/FeatureServer/16/query` · passed 3/3 live tests, ~144 ms

Municipal Advisory Council boundaries in Stanislaus County. Originally created by Public Works GIS. Ownership of this layer was taken over by the Planning Department in 2018. Wood Colony MAC was added in 2018.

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
  "action": "government.usgis_stanislaus_cou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Stanislaus County Assessor and ITC GIS

`government.usgis_stanislaus_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~46 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Public_Parcels"` |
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
  "action": "government.usgis_stanislaus_cou_rows.get",
  "inputs": {
    "service": "Public_Parcels",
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

