# Fire Hydrants some which have been located by the City using GPS

Public records and map data published by Fire Hydrants some which have been located by the City using GPS in the United States: Newcastle FireHydrants, Groundwater Wells Newcastle.

- **Category:** government
- **Website:** https://services8.arcgis.com/Tkj64juGWKKHPp01/arcgis/rest/services
- **API:** https://services8.arcgis.com/Tkj64juGWKKHPp01/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Fire Hydrants some which have been lo…

`government.usgis_fire_hydrants_services.list` · `GET /services` · passed 3/3 live tests, ~141 ms

List the map data services published by Fire Hydrants some which have been located by the City using GPS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fire_hydrants_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Newcastle FireHydrants (Fire Hydrants some which have been located by the Cit…

`government.usgis_fire_hydrants_top1.get` · `GET /services/Newcastle_FireHydrants/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

City of Newcastle Fire Hydrants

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
  "action": "government.usgis_fire_hydrants_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Fire Hydrants some which have been …

`government.usgis_fire_hydrants_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

Get rows from any data layer published by Fire Hydrants some which have been located by the City using GPS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Newcastle_FireHydrants"` |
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
  "action": "government.usgis_fire_hydrants_rows.get",
  "inputs": {
    "service": "Newcastle_FireHydrants",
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

## Not used

- `/services/Groundwater_Wells_Newcastle/FeatureServer/0/query`: failed live test: site returned an error

