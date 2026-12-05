# West Alabama Regional Commission

Public records and map data published by West Alabama Regional Commission in the United States: Bike and Pedestrian Plan Layers (WARC), Health Clinics layer for the underinsured - (WARC), Hospitals layer - (WARC).

- **Category:** government
- **Website:** https://services5.arcgis.com/4FkF0FRfs3fLDICE/arcgis/rest/services
- **API:** https://services5.arcgis.com/4FkF0FRfs3fLDICE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by West Alabama Regional Commission

`government.usgis_west_alabama_r_services.list` · `GET /services` · passed 3/3 live tests, ~238 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_west_alabama_r_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Bike and Pedestrian Plan Layers (WARC) (West Alabama Regional Commission)

`government.usgis_west_alabama_r_top1.get` · `GET /services/BikePed_June/FeatureServer/0/query` · passed 3/3 live tests, ~172 ms

Feature service of West Alabama Regional Commission's Bike and Pedestrian Plan layers.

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
  "action": "government.usgis_west_alabama_r_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Health Clinics layer for the underinsured - (WARC) (West Alabama Regional Com…

`government.usgis_west_alabama_r_top2.get` · `GET /services/Health_Clinics/FeatureServer/8/query` · passed 3/3 live tests, ~92 ms

Health clinics for the underinsured within the service area of West Alabama Regional Commission.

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
  "action": "government.usgis_west_alabama_r_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hospitals layer - (WARC) (West Alabama Regional Commission)

`government.usgis_west_alabama_r_top3.get` · `GET /services/Hospitals/FeatureServer/9/query` · passed 3/3 live tests, ~97 ms

Hospitals within the service area of West Alabama Regional Commission.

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
  "action": "government.usgis_west_alabama_r_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by West Alabama Regional Commission

`government.usgis_west_alabama_r_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BikePed_June"` |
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
  "action": "government.usgis_west_alabama_r_rows.get",
  "inputs": {
    "service": "BikePed_June",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

