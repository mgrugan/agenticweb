# United States Census Bureau

Public records and map data published by United States Census Bureau in the United States: Utility Locations, Mo-Kan City Boundaries, IFOF Elements.

- **Category:** government
- **Website:** https://services3.arcgis.com/6kmcRUkHohgDzKog/arcgis/rest/services
- **API:** https://services3.arcgis.com/6kmcRUkHohgDzKog/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by United States Census Bureau

`government.usgis_united_states_services.list` · `GET /services` · passed 3/3 live tests, ~121 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_united_states_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Utility Locations (United States Census Bureau)

`government.usgis_united_states_top1.get` · `GET /services/Utility_Locations/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

Feature class showing water treatment plants, wastewater facilities, power plants, and natural gas compressor stations within Mo-Kan's adminstrative boundaries.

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
  "action": "government.usgis_united_states_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mo-Kan City Boundaries (United States Census Bureau)

`government.usgis_united_states_top2.get` · `GET /services/MoKan_City_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

This feature class provides the boundaries and 2020 U.S. Census class, codes, and population information for the populated places of the Mo-Kan Regional Planning Council service area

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
  "action": "government.usgis_united_states_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### IFOF Elements (United States Census Bureau)

`government.usgis_united_states_top3.get` · `GET /services/IFOF_Elements/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Contains forest boundaries, tree inventory, facility locations, and other features within International Forest of Friendship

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
  "action": "government.usgis_united_states_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by United States Census Bureau

`government.usgis_united_states_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Utility_Locations"` |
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
  "action": "government.usgis_united_states_rows.get",
  "inputs": {
    "service": "Utility_Locations",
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

