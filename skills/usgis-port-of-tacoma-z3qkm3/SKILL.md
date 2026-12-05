# Port of Tacoma

Public records and map data published by Port of Tacoma in the United States: Port of Tacoma Website Redesign Web Map Layers, waterway labels, Port Utilities 2.

- **Category:** government
- **Website:** https://services1.arcgis.com/Z3QKm39v9Qbs2IR5/arcgis/rest/services
- **API:** https://services1.arcgis.com/Z3QKm39v9Qbs2IR5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Port of Tacoma Website Redesign Web Map Layers (Port of Tacoma)

`government.usgis_port_of_tacoma_top1.get` · `GET /services/Port_of_Tacoma_website_redesign_testing/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

These layers include the feature services for the Port of Tacoma Website Redesign. The layers include points of interest, terminals, port parcels and publicly accessible habitat sites.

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
  "action": "government.usgis_port_of_tacoma_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Waterway labels (Port of Tacoma)

`government.usgis_port_of_tacoma_top2.get` · `GET /services/waterway_labels/FeatureServer/0/query` · passed 3/3 live tests, ~139 ms

waterway labels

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
  "action": "government.usgis_port_of_tacoma_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Port Utilities 2 (Port of Tacoma)

`government.usgis_port_of_tacoma_top3.get` · `GET /services/Port_Utilities_2/FeatureServer/1/query` · passed 3/3 live tests, ~212 ms

Port Utilities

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
  "action": "government.usgis_port_of_tacoma_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Port of Tacoma

`government.usgis_port_of_tacoma_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~78 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Port_of_Tacoma_website_redesign_testing"` |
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
  "action": "government.usgis_port_of_tacoma_rows.get",
  "inputs": {
    "service": "Port_of_Tacoma_website_redesign_testing",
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

## Not used

- `/services`: failed live test: unstable response shape

