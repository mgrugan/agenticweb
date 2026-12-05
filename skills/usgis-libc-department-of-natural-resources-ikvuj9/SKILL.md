# LIBC Department of Natural Resources

Public records and map data published by LIBC Department of Natural Resources in the United States: Washington Licensed Cow Milk Dairy Farms, LummiReservationBorder, WSDA NEP Focus Areas (major).

- **Category:** government
- **Website:** https://services3.arcgis.com/ikVUj9YUYY9keza1/arcgis/rest/services
- **API:** https://services3.arcgis.com/ikVUj9YUYY9keza1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by LIBC Department of Natural Resources

`government.usgis_libc_departmen_services.list` · `GET /services` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_libc_departmen_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### LummiReservationBorder (LIBC Department of Natural Resources)

`government.usgis_libc_departmen_top2.get` · `GET /services/LummiReservationBorder/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Shows the approximate combined upland and tideland boundary of LIN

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
  "action": "government.usgis_libc_departmen_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WSDA NEP Focus Areas (major) (LIBC Department of Natural Resources)

`government.usgis_libc_departmen_top3.get` · `GET /services/WSDA_NEPFocusAreas/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Focus area watersheds for WSDA's NEP funded work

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
  "action": "government.usgis_libc_departmen_top3.get",
  "inputs": {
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

- `/services/WA_Dairies_2019_OCIO/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

