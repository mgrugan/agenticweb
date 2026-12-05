# Federal Railroad Administration (FRA)

Public records and map data published by Federal Railroad Administration (FRA) in the United States: Redistricting Map March 14 V 2 WFL1, Roanoke County November 2024 Election Data, Karst Areas Open Data.

- **Category:** government
- **Website:** https://services1.arcgis.com/VlZ73DcE2ya6FnSK/arcgis/rest/services
- **API:** https://services1.arcgis.com/VlZ73DcE2ya6FnSK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Federal Railroad Administration (FRA)

`government.usgis_federal_railro_services.list` · `GET /services` · passed 3/3 live tests, ~241 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_federal_railro_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Redistricting Map March 14 V 2 WFL1 (Federal Railroad Administration (FRA))

`government.usgis_federal_railro_top1.get` · `GET /services/Redistricting_Map_March_14_V__2_WFL1/FeatureServer/6/query` · passed 3/3 live tests, ~109 ms

please email any comments regarding the proposed changes to district and precinct boundaries to djacks@roanokecountyva.gov.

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
  "action": "government.usgis_federal_railro_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Roanoke County November 2024 Election Data (Federal Railroad Administration (…

`government.usgis_federal_railro_top2.get` · `GET /services/Roanoke_County_November_2024_Election_Data/FeatureServer/0/query` · passed 3/3 live tests, ~148 ms

Roanoke County voting data for the November 2024 election.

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
  "action": "government.usgis_federal_railro_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Karst Areas Open Data (Federal Railroad Administration (FRA))

`government.usgis_federal_railro_top3.get` · `GET /services/Karst_Areas_Hosted/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

Karst Areas data set was developed by the Virginia Division of Geology and Mineral Resources to depict areas of karst as defined by the presence of sinkholes.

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
  "action": "government.usgis_federal_railro_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Federal Railroad Administration (FRA)

`government.usgis_federal_railro_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~74 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Redistricting_Map_March_14_V__2_WFL1"` |
| `layer` | yes | integer | `6` |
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
  "action": "government.usgis_federal_railro_rows.get",
  "inputs": {
    "service": "Redistricting_Map_March_14_V__2_WFL1",
    "layer": 6,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

