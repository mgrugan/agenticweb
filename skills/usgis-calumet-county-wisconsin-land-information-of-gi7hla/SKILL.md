# Calumet County Wisconsin Land Information Office and the USGS

Public records and map data published by Calumet County Wisconsin Land Information Office and the USGS in the United States: Natural Gas and Electric Utilities, Wind and Solar Map Base Data, LandUse2022OD.

- **Category:** government
- **Website:** https://services6.arcgis.com/gI7hlABYSIIozaRg/arcgis/rest/services
- **API:** https://services6.arcgis.com/gI7hlABYSIIozaRg/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Calumet County Wisconsin Land Informa…

`government.usgis_calumet_county_services.list` · `GET /services` · passed 3/3 live tests, ~853 ms

List the map data services published by Calumet County Wisconsin Land Information Office and the USGS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_calumet_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Natural Gas and Electric Utilities (Calumet County Wisconsin Land Information…

`government.usgis_calumet_county_top1.get` · `GET /services/Natural_Gas_and_Electric_Utilities/FeatureServer/0/query` · passed 3/3 live tests, ~416 ms

Natural Gas and Electric Utilities layer used in comp plan story map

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
  "action": "government.usgis_calumet_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wind and Solar Map Base Data (Calumet County Wisconsin Land Information Offic…

`government.usgis_calumet_county_top2.get` · `GET /services/Wind_and_Solar_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

Wind and Solar Map For Comp Plan Story Map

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
  "action": "government.usgis_calumet_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Calumet County Wisconsin Land Infor…

`government.usgis_calumet_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

Get rows from any data layer published by Calumet County Wisconsin Land Information Office and the USGS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Natural_Gas_and_Electric_Utilities"` |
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
  "action": "government.usgis_calumet_county_rows.get",
  "inputs": {
    "service": "Natural_Gas_and_Electric_Utilities",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/LandUse2022OD/FeatureServer/0/query`: failed live test: site returned an error

