# Town of Williston Planning and Zoning

Public records and map data published by Town of Williston Planning and Zoning in the United States: Official Map for AGOL WFL1, State Regulated Resources.

- **Category:** government
- **Website:** https://services.arcgis.com/qZPG0tasU6QIqzTG/arcgis/rest/services
- **API:** https://services.arcgis.com/qZPG0tasU6QIqzTG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Williston Planning and Zoning

`government.usgis_town_of_willis_services.list` · `GET /services` · passed 3/3 live tests, ~206 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_willis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Official Map for AGOL WFL1 (Town of Williston Planning and Zoning)

`government.usgis_town_of_willis_top1.get` · `GET /services/Official_Map_for_AGOL_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

Map for use by Mobility Projects Group - depicts existing resources (trails, roads, transit routes, town-owned land, facilities/points of interest, desired grid streets and trail connections, parcel boundaries and zoning districts.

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
  "action": "government.usgis_town_of_willis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### State Regulated Resources (Town of Williston Planning and Zoning)

`government.usgis_town_of_willis_top2.get` · `GET /services/State_Regulated_Resources/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

This is a map of natural resources regulated by the State of Vermont Agency of Natural Resources.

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
  "action": "government.usgis_town_of_willis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Williston Planning and Zoning

`government.usgis_town_of_willis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~89 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Official_Map_for_AGOL_WFL1"` |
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
  "action": "government.usgis_town_of_willis_rows.get",
  "inputs": {
    "service": "Official_Map_for_AGOL_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

