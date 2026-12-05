# Town of Oakville

Public records and map data published by Town of Oakville in the United States: Polaris Parcels, 2018 Ward Boundaries.

- **Category:** government
- **Website:** https://services5.arcgis.com/QJebCdoMf4PF8fJP/arcgis/rest/services
- **API:** https://services5.arcgis.com/QJebCdoMf4PF8fJP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Oakville

`government.usgis_town_of_oakvil_services.list` · `GET /services` · passed 3/3 live tests, ~1043 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_oakvil_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Polaris Parcels (Town of Oakville)

`government.usgis_town_of_oakvil_top1.get` · `GET /services/Parcels_Addresses/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Teranet/Polaris Parcels with address information.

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
  "action": "government.usgis_town_of_oakvil_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2018 Ward Boundaries (Town of Oakville)

`government.usgis_town_of_oakvil_top2.get` · `GET /services/Seven_Ward_System_Boundaries_August_2016/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

2018 Ward Boundaries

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
  "action": "government.usgis_town_of_oakvil_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Oakville

`government.usgis_town_of_oakvil_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels_Addresses"` |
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
  "action": "government.usgis_town_of_oakvil_rows.get",
  "inputs": {
    "service": "Parcels_Addresses",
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

