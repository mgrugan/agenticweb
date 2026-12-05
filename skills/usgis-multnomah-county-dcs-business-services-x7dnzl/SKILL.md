# Multnomah County DCS - Business Services

Public records and map data published by Multnomah County DCS - Business Services in the United States: OR WA County Boundaries, Multnomah County Boundary, Multnomah County Taxlot Parcels.

- **Category:** government
- **Website:** https://services5.arcgis.com/x7DNZL1YqNQVNykA/arcgis/rest/services
- **API:** https://services5.arcgis.com/x7DNZL1YqNQVNykA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Multnomah County DCS - Business Services

`government.usgis_multnomah_coun_services.list` · `GET /services` · passed 3/3 live tests, ~597 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_multnomah_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OR WA County Boundaries (Multnomah County DCS - Business Services)

`government.usgis_multnomah_coun_top1.get` · `GET /services/OR_WA_County_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Oregon State and Washington State County Boundaries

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
  "action": "government.usgis_multnomah_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Multnomah County Boundary (Multnomah County DCS - Business Services)

`government.usgis_multnomah_coun_top2.get` · `GET /services/Multnomah_County_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~71 ms

Multnomah County Boundary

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
  "action": "government.usgis_multnomah_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Multnomah County Taxlot Parcels (Multnomah County DCS - Business Services)

`government.usgis_multnomah_coun_top3.get` · `GET /services/Multnomah_County_Taxlot_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~44 ms

Tax Parcels from the Multnomah County Department of Assessment, Recording and Taxation. For mapping, property analysis, and planning. Parcel boundaries are often approximated and this data should not be used to determine property boundaries. Care should be taken in the use and interpretation of thes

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
  "action": "government.usgis_multnomah_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Multnomah County DCS - Business Ser…

`government.usgis_multnomah_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~22 ms

Get rows from any data layer published by Multnomah County DCS - Business Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OR_WA_County_Boundaries"` |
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
  "action": "government.usgis_multnomah_coun_rows.get",
  "inputs": {
    "service": "OR_WA_County_Boundaries",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

