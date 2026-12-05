# US Government

Public records and map data published by US Government in the United States: CookCountybnds, Kansas City Traffic Camera Locations, stclair county ag census.

- **Category:** government
- **Website:** https://services1.arcgis.com/g2TonOxuRkIqSOFx/arcgis/rest/services
- **API:** https://services1.arcgis.com/g2TonOxuRkIqSOFx/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US Government

`government.usgis_us_government_services.list` · `GET /services` · passed 3/3 live tests, ~404 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_us_government_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CookCountybnds (US Government)

`government.usgis_us_government_top1.get` · `GET /services/CookCountybnds/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Wheeling, Cook County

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
  "action": "government.usgis_us_government_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Stclair county ag census (US Government)

`government.usgis_us_government_top3.get` · `GET /services/stclair_county_ag_census/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

St. Clair County, IL. Agricultural Census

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
  "action": "government.usgis_us_government_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by US Government

`government.usgis_us_government_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~96 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CookCountybnds"` |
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
  "action": "government.usgis_us_government_rows.get",
  "inputs": {
    "service": "CookCountybnds",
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

- `/services/Kansas_City_Traffic_Camera_Locations/FeatureServer/0/query`: failed live test: site returned an error

