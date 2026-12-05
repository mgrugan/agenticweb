# US Census Bureau

Public records and map data published by US Census Bureau in the United States: TIGERLine AmericanIndian AKNative HINative Lands, DOIWells LA Federal.

- **Category:** government
- **Website:** https://services.arcgis.com/4OV0eRKiLAYkbH2J/arcgis/rest/services
- **API:** https://services.arcgis.com/4OV0eRKiLAYkbH2J/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US Census Bureau

`government.usgis_us_census_bure_services.list` · `GET /services` · passed 3/3 live tests, ~420 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_us_census_bure_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TIGERLine AmericanIndian AKNative HINative Lands (US Census Bureau)

`government.usgis_us_census_bure_top1.get` · `GET /services/TIGERLine_AmericanIndian_AKNative_HINative_Lands/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

TIGER/Line Shapefile from https://catalog.data.gov/dataset/tiger-line-shapefile-2019-nation-u-s-current-american-indian-alaska-native-native-hawaiian-area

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
  "action": "government.usgis_us_census_bure_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by US Census Bureau

`government.usgis_us_census_bure_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~46 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TIGERLine_AmericanIndian_AKNative_HINative_Lands"` |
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
  "action": "government.usgis_us_census_bure_rows.get",
  "inputs": {
    "service": "TIGERLine_AmericanIndian_AKNative_HINative_Lands",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/DOIWells_LA_Federal/FeatureServer/0/query`: failed live test: site returned an error

