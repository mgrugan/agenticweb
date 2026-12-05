# County of San Diego

Public records and map data published by County of San Diego in the United States: public features v2 public view AlertSanDiego, COVID-19 Testing Locations PUBLIC VIEW, CaseRateMapBoundaries.

- **Category:** government
- **Website:** https://services1.arcgis.com/1vIhDJwtG5eNmiqX/arcgis/rest/services
- **API:** https://services1.arcgis.com/1vIhDJwtG5eNmiqX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County of San Diego

`government.usgis_county_of_san_services.list` · `GET /services` · passed 3/3 live tests, ~394 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_of_san_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public features v2 public view AlertSanDiego (County of San Diego)

`government.usgis_county_of_san_top1.get` · `GET /services/public_features_v2_public_view_AlertSanDiego/FeatureServer/0/query` · passed 3/3 live tests, ~61 ms

Public feed of emergency public information from the County of San Diego Office of Emergency Services (OES). Fire, evacuation, and other hazard boundaries are approximate and can change rapidly. This map is based on official mapping sources that show rough footprints of active emergencies and emer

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
  "action": "government.usgis_county_of_san_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### COVID-19 Testing Locations PUBLIC VIEW (County of San Diego)

`government.usgis_county_of_san_top2.get` · `GET /services/CoSD_COVID19_Testing_Locations_PUBLIC_VIEW/FeatureServer/0/query` · passed 3/3 live tests, ~63 ms

COVID-19 testing location information gathered by the CoSD T3 Strategy Team.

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
  "action": "government.usgis_county_of_san_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CaseRateMapBoundaries (County of San Diego)

`government.usgis_county_of_san_top3.get` · `GET /services/CaseRateMapBoundaries/FeatureServer/0/query` · passed 3/3 live tests, ~57 ms

Boundaries for Case Rate map. Indian Reservations, Military Facilities, Lakes, and Pacific Ocean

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
  "action": "government.usgis_county_of_san_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by County of San Diego

`government.usgis_county_of_san_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~64 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"public_features_v2_public_view_AlertSanDiego"` |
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
  "action": "government.usgis_county_of_san_rows.get",
  "inputs": {
    "service": "public_features_v2_public_view_AlertSanDiego",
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

