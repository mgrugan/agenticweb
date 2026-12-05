# gis.delcopa.gov

Public records and map data published by gis.delcopa.gov in the United States: Delaware County Municipal Boundaries, Delaware County Trail Parking and Trailheads, Delaware County Park Facilities and Amenities.

- **Category:** government
- **Website:** https://gis.delcopa.gov/arcgis/rest/services
- **API:** https://gis.delcopa.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.delcopa.gov

`government.usgis_gis_delcopa_services.list` · `GET /services` · passed 3/3 live tests, ~95 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_delcopa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Delaware County Municipal Boundaries (gis.delcopa.gov)

`government.usgis_gis_delcopa_top1.get` · `GET /services/Boundaries/Delaware_County_Municipal_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~183 ms

Municipal boundaries for Delaware County, PA.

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
  "action": "government.usgis_gis_delcopa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Delaware County Trail Parking and Trailheads (gis.delcopa.gov)

`government.usgis_gis_delcopa_top2.get` · `GET /services/Trails/Delaware_County_Trail_Parking_and_Trailheads/FeatureServer/0/query` · passed 3/3 live tests, ~1529 ms

Delaware County Trail Parking and Trailheads, published by gis.delcopa.gov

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
  "action": "government.usgis_gis_delcopa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Delaware County Park Facilities and Amenities (gis.delcopa.gov)

`government.usgis_gis_delcopa_top3.get` · `GET /services/OpenSpace_Parks_Recreation/Delaware_County_Park_Facilities/FeatureServer/0/query` · passed 3/3 live tests, ~866 ms

Delaware County Park Facilities and Amenities, published by gis.delcopa.gov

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
  "action": "government.usgis_gis_delcopa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.delcopa.gov.

