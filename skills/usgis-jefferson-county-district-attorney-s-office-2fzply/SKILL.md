# Jefferson County District Attorney's Office

Public records and map data published by Jefferson County District Attorney's Office in the United States: DA Public Data AGOL, Homicides2024, Homicides2025.

- **Category:** government
- **Website:** https://services2.arcgis.com/2FZPLYt8NeStZfN0/arcgis/rest/services
- **API:** https://services2.arcgis.com/2FZPLYt8NeStZfN0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Jefferson County District Attorney's …

`government.usgis_jefferson_coun_services.list` · `GET /services` · passed 3/3 live tests, ~805 ms

List the map data services published by Jefferson County District Attorney's Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_jefferson_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DA Public Data AGOL (Jefferson County District Attorney's Office)

`government.usgis_jefferson_coun_top1.get` · `GET /services/DA_Public_Data_AGOL/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

This layer is served as a hosted layer in ArcGIS Online showing DA Data for 2022 homicides in Jefferson County, AL and includes domestic violence information. The data has been scrubbed for identifying information including exact location.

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
  "action": "government.usgis_jefferson_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Homicides2024 (Jefferson County District Attorney's Office)

`government.usgis_jefferson_coun_top2.get` · `GET /services/Homicides2024/FeatureServer/1/query` · passed 3/3 live tests, ~102 ms

Layer showing Jefferson County, AL Homicide data for 2024. Data is curated by the District Attorney's Office and has been filtered to remove identifying information. This layer is for public use.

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
  "action": "government.usgis_jefferson_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Homicides2025 (Jefferson County District Attorney's Office)

`government.usgis_jefferson_coun_top3.get` · `GET /services/Homicides2025/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Layer showing Jefferson County, AL Homicide data for 2024. Data is curated by the District Attorney's Office and has been filtered to remove identifying information. This layer is for public use.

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
  "action": "government.usgis_jefferson_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Jefferson County District Attorney'…

`government.usgis_jefferson_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~45 ms

Get rows from any data layer published by Jefferson County District Attorney's Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DA_Public_Data_AGOL"` |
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
  "action": "government.usgis_jefferson_coun_rows.get",
  "inputs": {
    "service": "DA_Public_Data_AGOL",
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

