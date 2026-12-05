# City Of Boulder

Public records and map data published by City Of Boulder in the United States: BPD Crime Incident Blotter, Police Districts, BPD Offenses.

- **Category:** government
- **Website:** https://services.arcgis.com/ePKBjXrBZ2vEEgWd/arcgis/rest/services
- **API:** https://services.arcgis.com/ePKBjXrBZ2vEEgWd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City Of Boulder

`government.usgis_city_of_boulde_services.list` · `GET /services` · passed 3/3 live tests, ~951 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_boulde_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BPD Crime Incident Blotter (City Of Boulder)

`government.usgis_city_of_boulde_top1.get` · `GET /services/BPD_Crime_Incident_Blotter/FeatureServer/0/query` · passed 3/3 live tests, ~70 ms

BPD Crime Incident Blotter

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
  "action": "government.usgis_city_of_boulde_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Police Districts (City Of Boulder)

`government.usgis_city_of_boulde_top2.get` · `GET /services/Police_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~648 ms

BPD Police Districts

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
  "action": "government.usgis_city_of_boulde_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BPD Offenses (City Of Boulder)

`government.usgis_city_of_boulde_top3.get` · `GET /services/BPD_Offenses/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

BPD Offenses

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
  "action": "government.usgis_city_of_boulde_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City Of Boulder

`government.usgis_city_of_boulde_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~90 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BPD_Crime_Incident_Blotter"` |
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
  "action": "government.usgis_city_of_boulde_rows.get",
  "inputs": {
    "service": "BPD_Crime_Incident_Blotter",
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

