# Delta County Colorado GIS

Public records and map data published by Delta County Colorado GIS in the United States: School Childcare Facilities, Childcare Buffers.

- **Category:** government
- **Website:** https://services.arcgis.com/QeP4KTYupqVTGfvB/arcgis/rest/services
- **API:** https://services.arcgis.com/QeP4KTYupqVTGfvB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Delta County Colorado GIS

`government.usgis_delta_county_c_services.list` · `GET /services` · passed 3/3 live tests, ~184 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_delta_county_c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### School Childcare Facilities (Delta County Colorado GIS)

`government.usgis_delta_county_c_top1.get` · `GET /services/School_Childcare_Facilities/FeatureServer/1/query` · passed 3/3 live tests, ~68 ms

To show general area of taxed property boundaries and ownership in Delta County Colorado. Properties of school, childcare, churches, and park facilities. ----------------------------------------------------------------------------------- All users of this dataset must agree to the following constr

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
  "action": "government.usgis_delta_county_c_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Childcare Buffers (Delta County Colorado GIS)

`government.usgis_delta_county_c_top2.get` · `GET /services/Childcare_Buffers/FeatureServer/2/query` · passed 3/3 live tests, ~685 ms

1000 ft and 1 mile buffers from, school, childcare, church, and park facilities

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
  "action": "government.usgis_delta_county_c_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Delta County Colorado GIS

`government.usgis_delta_county_c_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~579 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"School_Childcare_Facilities"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_delta_county_c_rows.get",
  "inputs": {
    "service": "School_Childcare_Facilities",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

