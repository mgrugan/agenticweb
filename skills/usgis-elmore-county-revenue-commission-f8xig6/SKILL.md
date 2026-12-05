# Elmore County Revenue Commission.

Public records and map data published by Elmore County Revenue Commission. in the United States: Elmore Roads and Hydro Features, OwnerParcel.

- **Category:** government
- **Website:** https://services9.arcgis.com/F8Xig6Pjld0x0gpn/arcgis/rest/services
- **API:** https://services9.arcgis.com/F8Xig6Pjld0x0gpn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Elmore County Revenue Commission

`government.usgis_elmore_county_services.list` · `GET /services` · passed 3/3 live tests, ~111 ms

List the map data services published by Elmore County Revenue Commission.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_elmore_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Elmore Roads and Hydro Features (Elmore County Revenue Commission.)

`government.usgis_elmore_county_top1.get` · `GET /services/Elmore_Roads_and_Hydro_Features/FeatureServer/0/query` · passed 3/3 live tests, ~749 ms

Elmore Roads and Hydro Features exported from Revenue Server until I can get certificate issues sorted out.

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
  "action": "government.usgis_elmore_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OwnerParcel (Elmore County Revenue Commission.)

`government.usgis_elmore_county_top2.get` · `GET /services/OwnerParcel/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Elmore County Alabama "OwnerParcel" Feature Layer from Revenue.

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
  "action": "government.usgis_elmore_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Elmore County Revenue Commission

`government.usgis_elmore_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

Get rows from any data layer published by Elmore County Revenue Commission.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Elmore_Roads_and_Hydro_Features"` |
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
  "action": "government.usgis_elmore_county_rows.get",
  "inputs": {
    "service": "Elmore_Roads_and_Hydro_Features",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

