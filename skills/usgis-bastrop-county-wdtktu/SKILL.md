# Bastrop County

Public records and map data published by Bastrop County in the United States: COVID19 Cases PublicView, COVID19 Cases version2 Public, RoadCenterline.

- **Category:** government
- **Website:** https://services3.arcgis.com/wdTkTU0MdZbNBEZy/arcgis/rest/services
- **API:** https://services3.arcgis.com/wdTkTU0MdZbNBEZy/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bastrop County

`government.usgis_bastrop_county_services.list` · `GET /services` · passed 3/3 live tests, ~231 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bastrop_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### COVID19 Cases PublicView (Bastrop County)

`government.usgis_bastrop_county_top1.get` · `GET /services/COVID19_Cases_PublicView/FeatureServer/0/query` · passed 3/3 live tests, ~307 ms

COVID-19 cases impact in the cities, postal communities and county-wide in Bastrop County, TX.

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
  "action": "government.usgis_bastrop_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RoadCenterline (Bastrop County)

`government.usgis_bastrop_county_top3.get` · `GET /services/RoadCenterline/FeatureServer/0/query` · passed 3/3 live tests, ~285 ms

Roadways in Bastrop County, TX.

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
  "action": "government.usgis_bastrop_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Bastrop County

`government.usgis_bastrop_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"COVID19_Cases_PublicView"` |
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
  "action": "government.usgis_bastrop_county_rows.get",
  "inputs": {
    "service": "COVID19_Cases_PublicView",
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

## Not used

- `/services/COVID19_Cases_version2_Public/FeatureServer/0/query`: failed live test: site returned an error

