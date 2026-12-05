# Orange County

Public records and map data published by Orange County in the United States: All Counties Dark, Tax Sale Data, INVEST all View.

- **Category:** government
- **Website:** https://services1.arcgis.com/0U8EQ1FrumPeIqDb/arcgis/rest/services
- **API:** https://services1.arcgis.com/0U8EQ1FrumPeIqDb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Orange County

`government.usgis_orange_county_services.list` · `GET /services` · passed 3/3 live tests, ~412 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_orange_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### All Counties Dark (Orange County)

`government.usgis_orange_county_top1.get` · `GET /services/Nearby_Counties/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

All Florida counties darkened to highlight Orange County.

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
  "action": "government.usgis_orange_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tax Sale Data (Orange County)

`government.usgis_orange_county_top2.get` · `GET /services/Tax_Sale_Data/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

Orange County Comptroller Tax Sale Data. Updated Weekly.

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
  "action": "government.usgis_orange_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### INVEST all View (Orange County)

`government.usgis_orange_county_top3.get` · `GET /services/INVEST_all_View/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

All INVEST data for OCFL Atlas and INVEST Story Map.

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
  "action": "government.usgis_orange_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Orange County

`government.usgis_orange_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~47 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Nearby_Counties"` |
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
  "action": "government.usgis_orange_county_rows.get",
  "inputs": {
    "service": "Nearby_Counties",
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

