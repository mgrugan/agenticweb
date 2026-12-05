# Louisiana Department of Health

Public records and map data published by Louisiana Department of Health in the United States: SuperBowlTrafficClosures, 2025 Super Bowl LIX Taxi and Pedicab Pick-up/Drop-off Location, Voluntary Evacuation Area.

- **Category:** government
- **Website:** https://services.arcgis.com/VhMjCzR3cIjEkh7L/arcgis/rest/services
- **API:** https://services.arcgis.com/VhMjCzR3cIjEkh7L/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Louisiana Department of Health

`government.usgis_louisiana_depa_services.list` · `GET /services` · passed 3/3 live tests, ~685 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_louisiana_depa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SuperBowlTrafficClosures (Louisiana Department of Health)

`government.usgis_louisiana_depa_top1.get` · `GET /services/SuperBowlTrafficClosures/FeatureServer/35/query` · passed 3/3 live tests, ~146 ms

A feature service showing traffic closures in and around the City as related to the Super Bowl.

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
  "action": "government.usgis_louisiana_depa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2025 Super Bowl LIX Taxi and Pedicab Pick-up/Drop-off Location (Louisiana Dep…

`government.usgis_louisiana_depa_top2.get` · `GET /services/SuperBowl_TaxiPedicab_PickupDropoff/FeatureServer/0/query` · passed 3/3 live tests, ~187 ms

Pickup/Dropoff location for Taxis and Pedicabs for 2025 Super Bowl LIX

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
  "action": "government.usgis_louisiana_depa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Voluntary Evacuation Area (Louisiana Department of Health)

`government.usgis_louisiana_depa_top3.get` · `GET /services/VoluntaryEvacuationArea/FeatureServer/0/query` · passed 3/3 live tests, ~150 ms

A layer showing voluntary evacuation called for areas outside levees.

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
  "action": "government.usgis_louisiana_depa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Louisiana Department of Health

`government.usgis_louisiana_depa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~157 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SuperBowlTrafficClosures"` |
| `layer` | yes | integer | `35` |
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
  "action": "government.usgis_louisiana_depa_rows.get",
  "inputs": {
    "service": "SuperBowlTrafficClosures",
    "layer": 35,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

