# Chicago Metropolitan Agency for Planning staff and interns.

Public records and map data published by Chicago Metropolitan Agency for Planning staff and interns. in the United States: Geo242 Map donation amount WFL1, Share of Units that are Affordable in Chicago, Air Toxins in Greater Englewod WFL1.

- **Category:** government
- **Website:** https://services7.arcgis.com/8kZv9DESIQ1hYuyJ/arcgis/rest/services
- **API:** https://services7.arcgis.com/8kZv9DESIQ1hYuyJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Chicago Metropolitan Agency for Plann…

`government.usgis_chicago_metrop_services.list` · `GET /services` · passed 3/3 live tests, ~2899 ms

List the map data services published by Chicago Metropolitan Agency for Planning staff and interns.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_chicago_metrop_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Geo242 Map donation amount WFL1 (Chicago Metropolitan Agency for Planning sta…

`government.usgis_chicago_metrop_top1.get` · `GET /services/Geo242_Map_donation_amount____WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

hola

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
  "action": "government.usgis_chicago_metrop_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Air Toxins in Greater Englewod WFL1 (Chicago Metropolitan Agency for Planning…

`government.usgis_chicago_metrop_top3.get` · `GET /services/Air_Toxins_in_Greater_Englewod_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Air Toxins in Greater Englewod WFL1, published by Chicago Metropolitan Agency for Planning staff and interns.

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
  "action": "government.usgis_chicago_metrop_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Chicago Metropolitan Agency for Pla…

`government.usgis_chicago_metrop_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

Get rows from any data layer published by Chicago Metropolitan Agency for Planning staff and interns.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Geo242_Map_donation_amount____WFL1"` |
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
  "action": "government.usgis_chicago_metrop_rows.get",
  "inputs": {
    "service": "Geo242_Map_donation_amount____WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/Affordable_Housing_in_Chicago_PUMA20_2025/FeatureServer/0/query`: failed live test: site returned an error

