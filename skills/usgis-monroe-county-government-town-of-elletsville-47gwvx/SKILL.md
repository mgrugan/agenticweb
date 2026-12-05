# Monroe County Government Town of Elletsville Town of Stinesville

Public records and map data published by Monroe County Government Town of Elletsville Town of Stinesville in the United States: Block Group Census, Zoning Districts, Locally Designated Historic Districts.

- **Category:** government
- **Website:** https://services9.arcgis.com/47GwVXZ9a8thrviM/arcgis/rest/services
- **API:** https://services9.arcgis.com/47GwVXZ9a8thrviM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Monroe County Government Town of Elle…

`government.usgis_monroe_county_services.list` · `GET /services` · passed 3/3 live tests, ~317 ms

List the map data services published by Monroe County Government Town of Elletsville Town of Stinesville

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_monroe_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Block Group Census (Monroe County Government Town of Elletsville Town of Stin…

`government.usgis_monroe_county_top1.get` · `GET /services/Block_Group_Census/FeatureServer/148/query` · passed 3/3 live tests, ~102 ms

2020 Census data at the Block Group level. Population and Housing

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
  "action": "government.usgis_monroe_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning Districts (Monroe County Government Town of Elletsville Town of Stines…

`government.usgis_monroe_county_top2.get` · `GET /services/Zoning_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

This data contains polygon features that represent the official Zoning districts in the City of Bloomington, Indiana. The Zoning districts are defined by the Unified Development Ordinance that was approved on May 17th, 2020. The data is primarily used for viewing, querying, and map output productio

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
  "action": "government.usgis_monroe_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Locally Designated Historic Districts (Monroe County Government Town of Ellet…

`government.usgis_monroe_county_top3.get` · `GET /services/Locally_Designated_Historic_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

The Historic Preservation layers designate which areas are noted as a cultural historic resource on a local, state, and/or national level.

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
  "action": "government.usgis_monroe_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Monroe County Government Town of El…

`government.usgis_monroe_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by Monroe County Government Town of Elletsville Town of Stinesville

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Block_Group_Census"` |
| `layer` | yes | integer | `148` |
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
  "action": "government.usgis_monroe_county_rows.get",
  "inputs": {
    "service": "Block_Group_Census",
    "layer": 148,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

