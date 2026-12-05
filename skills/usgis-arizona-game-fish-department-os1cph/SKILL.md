# Arizona Game & Fish Department

Public records and map data published by Arizona Game & Fish Department in the United States: Buckeye Hunting Areas, Trout Special Regulation Waters, Bass Special Regulation Waters.

- **Category:** government
- **Website:** https://services2.arcgis.com/os1CphwIyxBDDUGn/arcgis/rest/services
- **API:** https://services2.arcgis.com/os1CphwIyxBDDUGn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arizona Game & Fish Department

`government.usgis_arizona_game_f_services.list` · `GET /services` · passed 3/3 live tests, ~854 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arizona_game_f_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Buckeye Hunting Areas (Arizona Game & Fish Department)

`government.usgis_arizona_game_f_top1.get` · `GET /services/BuckeyeHunting/FeatureServer/12/query` · passed 3/3 live tests, ~113 ms

A Buckeye, Arizona land and hunting reference service combining wildlife areas, access ranches, managed lands, land ownership, and building footprints for access and restriction mapping.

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
  "action": "government.usgis_arizona_game_f_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Arizona Game & Fish Department

`government.usgis_arizona_game_f_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BuckeyeHunting"` |
| `layer` | yes | integer | `12` |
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
  "action": "government.usgis_arizona_game_f_rows.get",
  "inputs": {
    "service": "BuckeyeHunting",
    "layer": 12,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/TroutSpecialRegulations2017_2018/FeatureServer/0/query`: failed live test: site returned an error
- `/services/BassSpecialRegulations2017_2018/FeatureServer/0/query`: failed live test: site returned an error

