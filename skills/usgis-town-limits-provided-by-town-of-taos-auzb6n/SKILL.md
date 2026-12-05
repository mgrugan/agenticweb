# Town Limits provided by Town of Taos.

Public records and map data published by Town Limits provided by Town of Taos. in the United States: Taos County Parcels within seven miles of the Town of Taos, Town Limits, NM 911 Addresses Small Scale.

- **Category:** government
- **Website:** https://services8.arcgis.com/AUzB6nOCWYow3ofS/arcgis/rest/services
- **API:** https://services8.arcgis.com/AUzB6nOCWYow3ofS/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town Limits provided by Town of Taos

`government.usgis_town_limits_pr_services.list` · `GET /services` · passed 3/3 live tests, ~204 ms

List the map data services published by Town Limits provided by Town of Taos.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_limits_pr_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Taos County Parcels within seven miles of the Town of Taos (Town Limits provi…

`government.usgis_town_limits_pr_top1.get` · `GET /services/Taos_County_Parcels_within_seven_miles_of_the_Town_of_Taos/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

Parcel data provided by Taos County Assessor's Office. Dated February 9th, 2026. Only parcels within a 7-mile buffer of the town are included. The attributes have been edited by the Town of Taos to add a link to the Assessor's Lookup webpage.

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
  "action": "government.usgis_town_limits_pr_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Town Limits (Town Limits provided by Town of Taos.)

`government.usgis_town_limits_pr_top2.get` · `GET /services/Town_Limits/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

Town Limits for the Town of Taos as of June 18th 2026. Following annexation ordinance 2026-06. Annexation of property off of Paseo del Canon East.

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
  "action": "government.usgis_town_limits_pr_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NM 911 Addresses Small Scale (Town Limits provided by Town of Taos.)

`government.usgis_town_limits_pr_top3.get` · `GET /services/NM_911_Addresses_Small_Scale/FeatureServer/33/query` · passed 3/3 live tests, ~107 ms

NM E911 Addresses, number and suffix only for scales 1:960 and smaller. Data from November 2026.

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
  "action": "government.usgis_town_limits_pr_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town Limits provided by Town of Taos

`government.usgis_town_limits_pr_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

Get rows from any data layer published by Town Limits provided by Town of Taos.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Taos_County_Parcels_within_seven_miles_of_the_Town_of_Taos"` |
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
  "action": "government.usgis_town_limits_pr_rows.get",
  "inputs": {
    "service": "Taos_County_Parcels_within_seven_miles_of_the_Town_of_Taos",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

