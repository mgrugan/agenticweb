# MI School Data and Data Driven Detroit.

Public records and map data published by MI School Data and Data Driven Detroit. in the United States: KEEDPublishingSocioEconomic, Bridge MI Brownfields, Detroit Border.

- **Category:** government
- **Website:** https://services2.arcgis.com/HsXtOCMp1Nis1Ogr/arcgis/rest/services
- **API:** https://services2.arcgis.com/HsXtOCMp1Nis1Ogr/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by MI School Data and Data Driven Detroit

`government.usgis_mi_school_data_services.list` · `GET /services` · passed 3/3 live tests, ~2439 ms

List the map data services published by MI School Data and Data Driven Detroit.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mi_school_data_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### KEEDPublishingSocioEconomic (MI School Data and Data Driven Detroit.)

`government.usgis_mi_school_data_top1.get` · `GET /services/KEEDPublishingSocioEconomic/FeatureServer/0/query` · passed 3/3 live tests, ~189 ms

These Socioeconomic Indicators are from the American Community Survey, 2014 5-year estimates. They are at Zip Code level for Oakland, Macomb and Wayne Counties.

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
  "action": "government.usgis_mi_school_data_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Detroit Border (MI School Data and Data Driven Detroit.)

`government.usgis_mi_school_data_top3.get` · `GET /services/Detroit_Border/FeatureServer/0/query` · passed 3/3 live tests, ~159 ms

Data Driven Detroit's Detroit border.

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
  "action": "government.usgis_mi_school_data_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by MI School Data and Data Driven Detroit

`government.usgis_mi_school_data_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~70 ms

Get rows from any data layer published by MI School Data and Data Driven Detroit.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"KEEDPublishingSocioEconomic"` |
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
  "action": "government.usgis_mi_school_data_rows.get",
  "inputs": {
    "service": "KEEDPublishingSocioEconomic",
    "layer": 0,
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

- `/services/Bridge_MI_Brownfields/FeatureServer/0/query`: failed live test: site returned an error

