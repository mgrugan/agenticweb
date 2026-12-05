# Albemarle County

Public records and map data published by Albemarle County in the United States: County Online, ACSA LSLI Public.

- **Category:** government
- **Website:** https://services2.arcgis.com/OS21qeuPwRnS7y5V/arcgis/rest/services
- **API:** https://services2.arcgis.com/OS21qeuPwRnS7y5V/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Albemarle County

`government.usgis_albemarle_coun_services.list` · `GET /services` · passed 3/3 live tests, ~252 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_albemarle_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Online (Albemarle County)

`government.usgis_albemarle_coun_top1.get` · `GET /services/County_Online/FeatureServer/24/query` · passed 3/3 live tests, ~193 ms

Albemarle County GIS Data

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
  "action": "government.usgis_albemarle_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ACSA LSLI Public (Albemarle County)

`government.usgis_albemarle_coun_top2.get` · `GET /services/LSLI_Public/FeatureServer/0/query` · passed 3/3 live tests, ~234 ms

Lead Service Line Inventory for Public Display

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
  "action": "government.usgis_albemarle_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Albemarle County

`government.usgis_albemarle_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"County_Online"` |
| `layer` | yes | integer | `24` |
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
  "action": "government.usgis_albemarle_coun_rows.get",
  "inputs": {
    "service": "County_Online",
    "layer": 24,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

