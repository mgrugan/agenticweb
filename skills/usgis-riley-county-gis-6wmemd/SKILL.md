# Riley County GIS

Public records and map data published by Riley County GIS in the United States: race aian4, Veterans, Internet.

- **Category:** government
- **Website:** https://services.arcgis.com/6WmEmDp2YlKJjhJt/arcgis/rest/services
- **API:** https://services.arcgis.com/6WmEmDp2YlKJjhJt/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Riley County GIS

`government.usgis_riley_county_g_services.list` · `GET /services` · passed 3/3 live tests, ~486 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_riley_county_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Race aian4 (Riley County GIS)

`government.usgis_riley_county_g_top1.get` · `GET /services/race_aian4/FeatureServer/0/query` · passed 3/3 live tests, ~161 ms

Layer depicting the percentage of survey participants who report being "American Indian/Alaska Native alone".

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
  "action": "government.usgis_riley_county_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Veterans (Riley County GIS)

`government.usgis_riley_county_g_top2.get` · `GET /services/Veterans/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

Estimated percentage (%) of residents (male and female) who are veterans of the U.S. military in Riley County, KS. Data: U.S. Census Bureau (American Community Survey 5-Year (2012-2016)) | Map credit: Riley County GIS & Endeavor Mapping Company L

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
  "action": "government.usgis_riley_county_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Internet (Riley County GIS)

`government.usgis_riley_county_g_top3.get` · `GET /services/Internet/FeatureServer/0/query` · passed 3/3 live tests, ~741 ms

Estimated percent (%) of residents with broadband internet access in Riley County, KS Data: U.S. Census Bureau (American Community Survey 5-Year (2012-2016)) | Map credit: Riley County GIS & Endeavor Mapping Company LLC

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
  "action": "government.usgis_riley_county_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Riley County GIS

`government.usgis_riley_county_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~45 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"race_aian4"` |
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
  "action": "government.usgis_riley_county_g_rows.get",
  "inputs": {
    "service": "race_aian4",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

