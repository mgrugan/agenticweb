# Russell County GIS

Public records and map data published by Russell County GIS in the United States: Road Centerline, Russell Voting Wards.

- **Category:** government
- **Website:** https://services2.arcgis.com/1ufANJSTSqs8jV0y/arcgis/rest/services
- **API:** https://services2.arcgis.com/1ufANJSTSqs8jV0y/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Russell County GIS

`government.usgis_russell_county_services.list` · `GET /services` · passed 3/3 live tests, ~261 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_russell_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Road Centerline (Russell County GIS)

`government.usgis_russell_county_top1.get` · `GET /services/Road_Centerline/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Roads Centerline for Russell County Kansas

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
  "action": "government.usgis_russell_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Russell Voting Wards (Russell County GIS)

`government.usgis_russell_county_top2.get` · `GET /services/Russell_Voting_Wards/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Voting Wards withing the city of Rusell, Kansas as determined by the city council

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
  "action": "government.usgis_russell_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Russell County GIS

`government.usgis_russell_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~596 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Road_Centerline"` |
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
  "action": "government.usgis_russell_county_rows.get",
  "inputs": {
    "service": "Road_Centerline",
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

