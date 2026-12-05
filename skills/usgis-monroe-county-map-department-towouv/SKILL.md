# Monroe County Map Department

Public records and map data published by Monroe County Map Department in the United States: Parcels, FEMA Flood Zones, Subdivisions.

- **Category:** government
- **Website:** https://services8.arcgis.com/ToWOUVqNUhbTXzVc/arcgis/rest/services
- **API:** https://services8.arcgis.com/ToWOUVqNUhbTXzVc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Monroe County Map Department

`government.usgis_monroe_county_services.list` · `GET /services` · passed 3/3 live tests, ~153 ms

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

### Parcels (Monroe County Map Department)

`government.usgis_monroe_county_top1.get` · `GET /services/Parcels/FeatureServer/2/query` · passed 3/3 live tests, ~152 ms

Parcel Data for Monroe County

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

### FEMA Flood Zones (Monroe County Map Department)

`government.usgis_monroe_county_top2.get` · `GET /services/Monroe_Flood_Zones/FeatureServer/72/query` · passed 3/3 live tests, ~73 ms

Flood Zone file for Monroe County. Data was taken directly from FEMA.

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
  "action": "government.usgis_monroe_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Subdivisions (Monroe County Map Department)

`government.usgis_monroe_county_top3.get` · `GET /services/Monroe_Subdivision_Boundaries/FeatureServer/6/query` · passed 3/3 live tests, ~71 ms

Boundaries for all platted and recorded subdivisions in Monroe County, Ohio.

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

### Get rows from any data layer published by Monroe County Map Department

`government.usgis_monroe_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels"` |
| `layer` | yes | integer | `2` |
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
    "service": "Parcels",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

