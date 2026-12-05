# Lassen County Assessor’s Office

Public records and map data published by Lassen County Assessor’s Office in the United States: War in Ukraine VIIRS WFL1, Lassen County Parcel, Jurupa Layers2.

- **Category:** government
- **Website:** https://services.arcgis.com/q3Zg9ERurv23iysr/arcgis/rest/services
- **API:** https://services.arcgis.com/q3Zg9ERurv23iysr/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lassen County Assessor’s Office

`government.usgis_lassen_county_services.list` · `GET /services` · passed 3/3 live tests, ~1964 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lassen_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### War in Ukraine VIIRS WFL1 (Lassen County Assessor’s Office)

`government.usgis_lassen_county_top1.get` · `GET /services/War_in_Ukraine___VIIRS_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Visualizations of the War in Ukraine that were created from data from Visible Infrared Imaging Radiometer Suite (VIIRS) sensor on the NASA/NOAA Suomi National Polar-orbiting Partnership (Suomi NPP) and NOAA-20 satellites.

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
  "action": "government.usgis_lassen_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lassen County Parcel (Lassen County Assessor’s Office)

`government.usgis_lassen_county_top2.get` · `GET /services/Lassen_Parcel_Final_Schema1/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

This data shows parcel information for Lassen County.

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
  "action": "government.usgis_lassen_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Lassen County Assessor’s Office

`government.usgis_lassen_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"War_in_Ukraine___VIIRS_WFL1"` |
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
  "action": "government.usgis_lassen_county_rows.get",
  "inputs": {
    "service": "War_in_Ukraine___VIIRS_WFL1",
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

- `/services/Jurupa_Layers2/FeatureServer/0/query`: failed live test: site returned an error

