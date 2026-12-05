# OSU - UFI&O - Campus GIS

Public records and map data published by OSU - UFI&O - Campus GIS in the United States: Str Bld a, Sit RR GI, Buildings labeled.

- **Category:** government
- **Website:** https://services1.arcgis.com/dePSdaG71BplHMCO/arcgis/rest/services
- **API:** https://services1.arcgis.com/dePSdaG71BplHMCO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by OSU - UFI&O - Campus GIS

`government.usgis_osu_ufi_o_camp_services.list` · `GET /services` · passed 3/3 live tests, ~218 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_osu_ufi_o_camp_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Str Bld a (OSU - UFI&O - Campus GIS)

`government.usgis_osu_ufi_o_camp_top1.get` · `GET /services/Str_Bld_a/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

OSU University Facilities, Infrastructure & Operations (UFI&O) Geographic Information Systems basemap (framework) layer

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
  "action": "government.usgis_osu_ufi_o_camp_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sit RR GI (OSU - UFI&O - Campus GIS)

`government.usgis_osu_ufi_o_camp_top2.get` · `GET /services/Sit_RR_GI/FeatureServer/52/query` · passed 3/3 live tests, ~129 ms

This point dataset was created to show the locations of public and residential all-gender, single-user restrooms on the OSU campus. These data were created from the AiM database and field collection. Last Updated: 8/28/2017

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
  "action": "government.usgis_osu_ufi_o_camp_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Buildings labeled (OSU - UFI&O - Campus GIS)

`government.usgis_osu_ufi_o_camp_top3.get` · `GET /services/Buildings_labeled/FeatureServer/7/query` · passed 3/3 live tests, ~117 ms

OSU University Facilities, Infrastructure & Operations (UFI&O) Geographic Information Systems basemap (framework) layer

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
  "action": "government.usgis_osu_ufi_o_camp_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by OSU - UFI&O - Campus GIS

`government.usgis_osu_ufi_o_camp_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~231 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Str_Bld_a"` |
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
  "action": "government.usgis_osu_ufi_o_camp_rows.get",
  "inputs": {
    "service": "Str_Bld_a",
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

