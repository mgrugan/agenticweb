# Federal Emergency Management Agency

Public records and map data published by Federal Emergency Management Agency in the United States: AccelaGIS XAPOMapServiceGDB20191211, Evacuation Routes 2021, Municipality.

- **Category:** government
- **Website:** https://services.arcgis.com/apTfC6SUmnNfnxuF/arcgis/rest/services
- **API:** https://services.arcgis.com/apTfC6SUmnNfnxuF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Federal Emergency Management Agency

`government.usgis_federal_emerge_services.list` · `GET /services` · passed 3/3 live tests, ~1344 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_federal_emerge_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AccelaGIS XAPOMapServiceGDB20191211 (Federal Emergency Management Agency)

`government.usgis_federal_emerge_top1.get` · `GET /services/AccelaGIS_XAPOMapServiceGDB20191211/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

Accela XAPO and Inspection Zones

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
  "action": "government.usgis_federal_emerge_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Evacuation Routes 2021 (Federal Emergency Management Agency)

`government.usgis_federal_emerge_top2.get` · `GET /services/Evacuation_Routes_2021/FeatureServer/0/query` · passed 3/3 live tests, ~34 ms

This GIS dataset represents major roads that are designated as evacuation routes in the event of an emergency evacuation in Hillsborough County, FL.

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
  "action": "government.usgis_federal_emerge_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Municipality (Federal Emergency Management Agency)

`government.usgis_federal_emerge_top3.get` · `GET /services/Municipality/FeatureServer/0/query` · passed 3/3 live tests, ~34 ms

Hillsborough County and municipality boundaries.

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
  "action": "government.usgis_federal_emerge_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Federal Emergency Management Agency

`government.usgis_federal_emerge_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~106 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AccelaGIS_XAPOMapServiceGDB20191211"` |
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
  "action": "government.usgis_federal_emerge_rows.get",
  "inputs": {
    "service": "AccelaGIS_XAPOMapServiceGDB20191211",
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

