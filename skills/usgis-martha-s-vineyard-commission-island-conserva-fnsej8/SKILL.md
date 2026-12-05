# Martha's Vineyard Commission & Island Conservation Partnership

Public records and map data published by Martha's Vineyard Commission & Island Conservation Partnership in the United States: TrailsMV Open Space Data pv, Walking TrailsTrailsMVApp view, TrailsMV POIs BottleFillingStations pv.

- **Category:** government
- **Website:** https://services1.arcgis.com/FNsEJ848HT5uDOHD/arcgis/rest/services
- **API:** https://services1.arcgis.com/FNsEJ848HT5uDOHD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Martha's Vineyard Commission & Island…

`government.usgis_martha_s_viney_services.list` · `GET /services` · passed 3/3 live tests, ~328 ms

List the map data services published by Martha's Vineyard Commission & Island Conservation Partnership

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_martha_s_viney_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TrailsMV Open Space Data pv (Martha's Vineyard Commission & Island Conservati…

`government.usgis_martha_s_viney_top1.get` · `GET /services/TrailsMV_Open_Space_Data_pv/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

Open space/conservation land that is displayed within the TrailsMV App. Public View. Last updated 12/4/26.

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
  "action": "government.usgis_martha_s_viney_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Walking TrailsTrailsMVApp view (Martha's Vineyard Commission & Island Conserv…

`government.usgis_martha_s_viney_top2.get` · `GET /services/Walking_Trails_-_TrailsMVApp_view/FeatureServer/0/query` · passed 3/3 live tests, ~162 ms

Walking trails within Dukes County MA that are displayed within the TrailsMV App. Uploaded 10/29/26.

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
  "action": "government.usgis_martha_s_viney_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TrailsMV POIs BottleFillingStations pv (Martha's Vineyard Commission & Island…

`government.usgis_martha_s_viney_top3.get` · `GET /services/TrailsMV_POIs_BottleFillingStations_pv/FeatureServer/0/query` · passed 3/3 live tests, ~175 ms

Water bottle filling stations extracted from the TrailsMV_POIs dataset.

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
  "action": "government.usgis_martha_s_viney_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Martha's Vineyard Commission & Isla…

`government.usgis_martha_s_viney_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~140 ms

Get rows from any data layer published by Martha's Vineyard Commission & Island Conservation Partnership

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TrailsMV_Open_Space_Data_pv"` |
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
  "action": "government.usgis_martha_s_viney_rows.get",
  "inputs": {
    "service": "TrailsMV_Open_Space_Data_pv",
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

