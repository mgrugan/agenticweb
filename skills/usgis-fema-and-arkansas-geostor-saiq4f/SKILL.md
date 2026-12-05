# FEMA and Arkansas Geostor

Public records and map data published by FEMA and Arkansas Geostor in the United States: Adair County Parcel Data, Active Transportation Infrastructure Equity Index 2021, TrailSystems.

- **Category:** government
- **Website:** https://services3.arcgis.com/Saiq4fph9UFbozPk/arcgis/rest/services
- **API:** https://services3.arcgis.com/Saiq4fph9UFbozPk/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FEMA and Arkansas Geostor

`government.usgis_fema_and_arkan_services.list` · `GET /services` · passed 3/3 live tests, ~207 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fema_and_arkan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Adair County Parcel Data (FEMA and Arkansas Geostor)

`government.usgis_fema_and_arkan_top1.get` · `GET /services/Adair_County_Parcel_Data/FeatureServer/12/query` · passed 3/3 live tests, ~172 ms

Select parcel data located in Adair County. The data was labeled 1-21 (Jan 2021?) and was obtained from the Adair County Assessor's office on January 10, 2022.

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
  "action": "government.usgis_fema_and_arkan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Active Transportation Infrastructure Equity Index 2021 (FEMA and Arkansas Geo…

`government.usgis_fema_and_arkan_top2.get` · `GET /services/Active_Transportation_Infrastructure_Equity_Index_2021/FeatureServer/576/query` · passed 3/3 live tests, ~393 ms

An active transportation infrastructure (ATI) equity index was developed for Benton and Washington counties in Arkansas by Trailblazers in order to support the region in prioritizing the future development of infrastructure. The index employed GIS methods described in Perlog (2015) to account for so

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
  "action": "government.usgis_fema_and_arkan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by FEMA and Arkansas Geostor

`government.usgis_fema_and_arkan_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Adair_County_Parcel_Data"` |
| `layer` | yes | integer | `12` |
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
  "action": "government.usgis_fema_and_arkan_rows.get",
  "inputs": {
    "service": "Adair_County_Parcel_Data",
    "layer": 12,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/TrailSystems/FeatureServer/0/query`: failed live test: site returned an error

