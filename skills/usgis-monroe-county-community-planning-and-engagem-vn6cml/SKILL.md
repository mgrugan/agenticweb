# Monroe County Community Planning and Engagement

Public records and map data published by Monroe County Community Planning and Engagement in the United States: Monroe County MCD, FEMA Flood Hazard 2020, Governor Primary 2022.

- **Category:** government
- **Website:** https://services2.arcgis.com/vn6CmLDc5f5u0ONG/arcgis/rest/services
- **API:** https://services2.arcgis.com/vn6CmLDc5f5u0ONG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Monroe County Community Planning and …

`government.usgis_monroe_county_services.list` · `GET /services` · passed 3/3 live tests, ~715 ms

List the map data services published by Monroe County Community Planning and Engagement

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_monroe_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Monroe County MCD (Monroe County Community Planning and Engagement)

`government.usgis_monroe_county_top1.get` · `GET /services/Monroe_County_MCD/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

Monroe County Minor Civil Divisions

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
  "action": "government.usgis_monroe_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Governor Primary 2022 (Monroe County Community Planning and Engagement)

`government.usgis_monroe_county_top3.get` · `GET /services/Governor_Primary_2022/FeatureServer/0/query` · passed 3/3 live tests, ~210 ms

Governor Primary 2022, published by Monroe County Community Planning and Engagement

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
  "action": "government.usgis_monroe_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Monroe County Community Planning an…

`government.usgis_monroe_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~159 ms

Get rows from any data layer published by Monroe County Community Planning and Engagement

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Monroe_County_MCD"` |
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
  "action": "government.usgis_monroe_county_rows.get",
  "inputs": {
    "service": "Monroe_County_MCD",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/FEMA_Flood_Hazard_2020/FeatureServer/0/query`: failed live test: site returned an error

