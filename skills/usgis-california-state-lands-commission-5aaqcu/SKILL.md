# California State Lands Commission

Public records and map data published by California State Lands Commission in the United States: Coastal Access Locations, CA State Lands Commission Leases, Administrative Maps.

- **Category:** government
- **Website:** https://services3.arcgis.com/5aaQCuq3e4GRvkFG/arcgis/rest/services
- **API:** https://services3.arcgis.com/5aaQCuq3e4GRvkFG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California State Lands Commission

`government.usgis_california_sta_services.list` · `GET /services` · passed 3/3 live tests, ~244 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_sta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Coastal Access Locations (California State Lands Commission)

`government.usgis_california_sta_top1.get` · `GET /services/Coastal_Access_Locations/FeatureServer/0/query` · passed 3/3 live tests, ~76 ms

This layer documents the locations and facilities of the beach access points and coastal features of interest documented by the California Coastal Access Guide and the Experience the California Coast guidebook series.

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
  "action": "government.usgis_california_sta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Administrative Maps (California State Lands Commission)

`government.usgis_california_sta_top3.get` · `GET /services/AdminMapsPublic/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

This data was created to depict portions of state-owned Sovereign Lands that are under the jurisdiction of the California State Lands Commission. Data coverage is currently limited to reaches 1A, 4A and 4B1 of the San Joaquin River, other sections are pending survey or digitization. Attention is dir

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
  "action": "government.usgis_california_sta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California State Lands Commission

`government.usgis_california_sta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Coastal_Access_Locations"` |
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
  "action": "government.usgis_california_sta_rows.get",
  "inputs": {
    "service": "Coastal_Access_Locations",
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

- `/services/CA_State_Lands_Commission_Leases/FeatureServer/0/query`: failed live test: site returned an error

