# Jacksonville GIS Department

Public records and map data published by Jacksonville GIS Department in the United States: Schools, Points of Interest, City Parcels.

- **Category:** government
- **Website:** https://cjaxgisweb.jacksonvillenc.gov/arcgis/rest/services
- **API:** https://cjaxgisweb.jacksonvillenc.gov/arcgis/rest
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Jacksonville GIS Department

`government.usgis_cjaxgisweb_jac_services.list` · `GET /services` · passed 3/3 live tests, ~74 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cjaxgisweb_jac_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Schools (Jacksonville GIS Department)

`government.usgis_cjaxgisweb_jac_top1.get` · `GET /services/CityPublicData/Schools/FeatureServer/2/query` · passed 3/3 live tests, ~595 ms

This dataset was developed to support the general public in locating school in Jacksonville, NC.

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
  "action": "government.usgis_cjaxgisweb_jac_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Points of Interest (Jacksonville GIS Department)

`government.usgis_cjaxgisweb_jac_top2.get` · `GET /services/CityPublicData/Points_of_Interest/FeatureServer/0/query` · passed 3/3 live tests, ~430 ms

This dataset was developed to support the general public in locating points of interest in Jacksonville, NC.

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
  "action": "government.usgis_cjaxgisweb_jac_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Parcels (Jacksonville GIS Department)

`government.usgis_cjaxgisweb_jac_top3.get` · `GET /services/CityPublicData/City_Parcels/FeatureServer/5/query` · passed 3/3 live tests, ~1191 ms

Parcels that are within corporate city limits.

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
  "action": "government.usgis_cjaxgisweb_jac_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://cjaxgisweb.jacksonvillenc.gov.

