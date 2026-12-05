# Tip of the Mitt Watershed Council

Public records and map data published by Tip of the Mitt Watershed Council in the United States: Mullett Lake Shoreline Survey 2016, Bear River Watershed, BearRiver 2008 poly.

- **Category:** government
- **Website:** https://services8.arcgis.com/iOTGKDZaCCAubV8c/arcgis/rest/services
- **API:** https://services8.arcgis.com/iOTGKDZaCCAubV8c/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Tip of the Mitt Watershed Council

`government.usgis_tip_of_the_mit_services.list` · `GET /services` · passed 3/3 live tests, ~367 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tip_of_the_mit_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Mullett Lake Shoreline Survey 2016 (Tip of the Mitt Watershed Council)

`government.usgis_tip_of_the_mit_top1.get` · `GET /services/data_for_website_CopyFeatu/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

During the summer of 2016, the Tip of the Mitt Watershed Council (Petoskey, MI) was contracted by Mullett Lake Area Preservation Society (M.A.P.S.) to conduct a shoreline survey of Mullett Lake. The survey was meant to replicate a 2008 shoreline survey, documenting conditions that can impact water q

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
  "action": "government.usgis_tip_of_the_mit_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bear River Watershed (Tip of the Mitt Watershed Council)

`government.usgis_tip_of_the_mit_top2.get` · `GET /services/Bear_River_Watershed/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Bear River Watershed drains from Walloon Lake in Charlevoix County to Lake Michigan in Petoskey.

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
  "action": "government.usgis_tip_of_the_mit_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BearRiver 2008 poly (Tip of the Mitt Watershed Council)

`government.usgis_tip_of_the_mit_top3.get` · `GET /services/BearRiver_2008_poly/FeatureServer/0/query` · passed 3/3 live tests, ~1300 ms

Bear River system polygon for use in water and environmental studies and planning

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
  "action": "government.usgis_tip_of_the_mit_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Tip of the Mitt Watershed Council

`government.usgis_tip_of_the_mit_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~68 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"data_for_website_CopyFeatu"` |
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
  "action": "government.usgis_tip_of_the_mit_rows.get",
  "inputs": {
    "service": "data_for_website_CopyFeatu",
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

