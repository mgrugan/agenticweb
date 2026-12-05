# Lower Loup Natural Resources District

Public records and map data published by Lower Loup Natural Resources District in the United States: PLSSTownshipRange, PLSSSection, County.

- **Category:** government
- **Website:** https://services9.arcgis.com/FDtnnjus5xCM22cP/arcgis/rest/services
- **API:** https://services9.arcgis.com/FDtnnjus5xCM22cP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lower Loup Natural Resources District

`government.usgis_lower_loup_nat_services.list` · `GET /services` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lower_loup_nat_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PLSSTownshipRange (Lower Loup Natural Resources District)

`government.usgis_lower_loup_nat_top1.get` · `GET /services/PLSSTownshipRange/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

Nebraska township-range boundaries clipped to LLNRD boundary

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
  "action": "government.usgis_lower_loup_nat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PLSSSection (Lower Loup Natural Resources District)

`government.usgis_lower_loup_nat_top2.get` · `GET /services/PLSSSection/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

Nebraska public land survey system (PLSS) township-range-section boundaries clipped to LLNRD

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
  "action": "government.usgis_lower_loup_nat_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County (Lower Loup Natural Resources District)

`government.usgis_lower_loup_nat_top3.get` · `GET /services/County/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

Nebraska counties clipped to LLNRD boundary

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
  "action": "government.usgis_lower_loup_nat_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Lower Loup Natural Resources District

`government.usgis_lower_loup_nat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~42 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PLSSTownshipRange"` |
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
  "action": "government.usgis_lower_loup_nat_rows.get",
  "inputs": {
    "service": "PLSSTownshipRange",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

