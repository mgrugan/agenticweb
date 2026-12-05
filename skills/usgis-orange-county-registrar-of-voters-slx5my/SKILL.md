# Orange County Registrar of Voters

Public records and map data published by Orange County Registrar of Voters in the United States: OC County Line, OCROV Cities Public, OC City Poly.

- **Category:** government
- **Website:** https://services3.arcgis.com/slX5MYawmKdsiRUf/arcgis/rest/services
- **API:** https://services3.arcgis.com/slX5MYawmKdsiRUf/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Orange County Registrar of Voters

`government.usgis_orange_county_services.list` · `GET /services` · passed 3/3 live tests, ~359 ms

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

### OC County Line (Orange County Registrar of Voters)

`government.usgis_orange_county_top1.get` · `GET /services/OC_County_Line/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

OC_County_Line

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

### OCROV Cities Public (Orange County Registrar of Voters)

`government.usgis_orange_county_top2.get` · `GET /services/OCROV_Cities_Public/FeatureServer/0/query` · passed 3/3 live tests, ~233 ms

OCROV_Cities_Public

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

### OC City Poly (Orange County Registrar of Voters)

`government.usgis_orange_county_top3.get` · `GET /services/city/FeatureServer/0/query` · passed 3/3 live tests, ~184 ms

OC_City_Poly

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

### Get rows from any data layer published by Orange County Registrar of Voters

`government.usgis_orange_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~166 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OC_County_Line"` |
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
    "service": "OC_County_Line",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

