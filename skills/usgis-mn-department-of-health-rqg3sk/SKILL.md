# MN Department of Health

Public records and map data published by MN Department of Health in the United States: county boundaries, tribal government, DWSMA SW rev.

- **Category:** government
- **Website:** https://services1.arcgis.com/RQG3sksSXcoDoIfj/arcgis/rest/services
- **API:** https://services1.arcgis.com/RQG3sksSXcoDoIfj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by MN Department of Health

`government.usgis_mn_department_services.list` · `GET /services` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mn_department_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County boundaries (MN Department of Health)

`government.usgis_mn_department_top1.get` · `GET /services/county_boundaries_dissolve/FeatureServer/0/query` · passed 3/3 live tests, ~151 ms

Counties in Minnesota.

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
  "action": "government.usgis_mn_department_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DWSMA SW rev (MN Department of Health)

`government.usgis_mn_department_top3.get` · `GET /services/DWSMA_SW_rev/FeatureServer/1/query` · passed 3/3 live tests, ~90 ms

New generation of Drinking Water Supply Management Areas for surface water (DWSMA-SW) intakes. This is the endorsed surface and subsurface area surrounding a public water supply intake that contains the scientifically calculated surface water protection area and is managed by the entity identified i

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
  "action": "government.usgis_mn_department_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by MN Department of Health

`government.usgis_mn_department_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"county_boundaries_dissolve"` |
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
  "action": "government.usgis_mn_department_rows.get",
  "inputs": {
    "service": "county_boundaries_dissolve",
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

## Not used

- `/services/tribal_government/FeatureServer/0/query`: failed live test: site returned an error

