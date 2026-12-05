# Monmouth University GIS Program

Public records and map data published by Monmouth University GIS Program in the United States: Plastic Pollution (relative weight), Craft Breweries 2019 04 12, shipping lanes.

- **Category:** government
- **Website:** https://services6.arcgis.com/hvDKfZPbo9U6dyyo/arcgis/rest/services
- **API:** https://services6.arcgis.com/hvDKfZPbo9U6dyyo/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Monmouth University GIS Program

`government.usgis_monmouth_unive_services.list` · `GET /services` · passed 3/3 live tests, ~493 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_monmouth_unive_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Plastic Pollution (relative weight) (Monmouth University GIS Program)

`government.usgis_monmouth_unive_top1.get` · `GET /services/Plastic_Pollution/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

Plastic pollution in the ocean for "Ocean plastics" tab in "Coastal Cultural Voyage for Elementary Students" story map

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
  "action": "government.usgis_monmouth_unive_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Craft Breweries 2019 04 12 (Monmouth University GIS Program)

`government.usgis_monmouth_unive_top2.get` · `GET /services/Craft_Breweries_2019_04_12/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

Craft breweries based on New Jersey Alcoholic Beverage Control licenses and New Jersey Craft Beer website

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
  "action": "government.usgis_monmouth_unive_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Monmouth University GIS Program

`government.usgis_monmouth_unive_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Plastic_Pollution"` |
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
  "action": "government.usgis_monmouth_unive_rows.get",
  "inputs": {
    "service": "Plastic_Pollution",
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

- `/services/shipping_lanes/FeatureServer/0/query`: failed live test: site returned an error

