# County of Sacramento and Regional Partners.

Public records and map data published by County of Sacramento and Regional Partners. in the United States: City Boundaries with Unincorporated, Parcels, Address.

- **Category:** government
- **Website:** https://services1.arcgis.com/5NARefyPVtAeuJPU/arcgis/rest/services
- **API:** https://services1.arcgis.com/5NARefyPVtAeuJPU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County of Sacramento and Regional Par…

`government.usgis_county_of_sacr_services.list` · `GET /services` · passed 3/3 live tests, ~284 ms

List the map data services published by County of Sacramento and Regional Partners.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_of_sacr_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Boundaries with Unincorporated (County of Sacramento and Regional Partne…

`government.usgis_county_of_sacr_top1.get` · `GET /services/CityBoundarieswithUnincorporated/FeatureServer/0/query` · passed 3/3 live tests, ~58 ms

City Boundaries with Unincorporated, published by County of Sacramento and Regional Partners.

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
  "action": "government.usgis_county_of_sacr_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels (County of Sacramento and Regional Partners.)

`government.usgis_county_of_sacr_top2.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

Parcels, published by County of Sacramento and Regional Partners.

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
  "action": "government.usgis_county_of_sacr_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Address (County of Sacramento and Regional Partners.)

`government.usgis_county_of_sacr_top3.get` · `GET /services/Address/FeatureServer/0/query` · passed 3/3 live tests, ~58 ms

Address, published by County of Sacramento and Regional Partners.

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
  "action": "government.usgis_county_of_sacr_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by County of Sacramento and Regional P…

`government.usgis_county_of_sacr_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~69 ms

Get rows from any data layer published by County of Sacramento and Regional Partners.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CityBoundarieswithUnincorporated"` |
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
  "action": "government.usgis_county_of_sacr_rows.get",
  "inputs": {
    "service": "CityBoundarieswithUnincorporated",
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

