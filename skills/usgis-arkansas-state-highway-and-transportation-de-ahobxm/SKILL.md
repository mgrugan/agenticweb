# Arkansas State Highway and Transportation Department

Public records and map data published by Arkansas State Highway and Transportation Department in the United States: AR ESRs, ArkansasSheltersInternal, Arkansas Counties.

- **Category:** government
- **Website:** https://services3.arcgis.com/aHoBXMRQeEIJbBUA/arcgis/rest/services
- **API:** https://services3.arcgis.com/aHoBXMRQeEIJbBUA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arkansas State Highway and Transporta…

`government.usgis_arkansas_state_services.list` · `GET /services` · passed 3/3 live tests, ~251 ms

List the map data services published by Arkansas State Highway and Transportation Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arkansas_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AR ESRs (Arkansas State Highway and Transportation Department)

`government.usgis_arkansas_state_top1.get` · `GET /services/AR_ESRs/FeatureServer/0/query` · passed 3/3 live tests, ~184 ms

Status of Arkansas Emergency Service Routes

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
  "action": "government.usgis_arkansas_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Arkansas State Highway and Transpor…

`government.usgis_arkansas_state_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~163 ms

Get rows from any data layer published by Arkansas State Highway and Transportation Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AR_ESRs"` |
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
  "action": "government.usgis_arkansas_state_rows.get",
  "inputs": {
    "service": "AR_ESRs",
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

## Not used

- `/services/ArkansasSheltersInternal/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Arkansas_Counties/FeatureServer/0/query`: failed live test: site returned an error

