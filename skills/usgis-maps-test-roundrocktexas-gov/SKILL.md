# City of Round Rock GIS IT Department

Public records and map data published by City of Round Rock GIS IT Department in the United States: Historic Parking Data - Geoevent Test, CapMetro Vehicle Locations.

- **Category:** government
- **Website:** https://maps-test.roundrocktexas.gov/arcgis/rest/services
- **API:** https://maps-test.roundrocktexas.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Round Rock GIS IT Department

`government.usgis_maps_test_roun_services.list` · `GET /services` · passed 3/3 live tests, ~98 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_test_roun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Historic Parking Data - Geoevent Test (City of Round Rock GIS IT Department)

`government.usgis_maps_test_roun_top1.get` · `GET /services/Hosted/ParkingData_Historical/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

A live long term parking data feed information for downtown city parking garages and streets.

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
  "action": "government.usgis_maps_test_roun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CapMetro Vehicle Locations (City of Round Rock GIS IT Department)

`government.usgis_maps_test_roun_top2.get` · `GET /services/CapMetro_Vehicles_Output/FeatureServer/0/query` · passed 3/3 live tests, ~134 ms

This layer contains the CapMetro Vehicle Locations within the City of Round Rock.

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
  "action": "government.usgis_maps_test_roun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Round Rock GIS IT Department

`government.usgis_maps_test_roun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~66 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CapMetro_Vehicles_Output"` |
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
  "action": "government.usgis_maps_test_roun_rows.get",
  "inputs": {
    "service": "CapMetro_Vehicles_Output",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps-test.roundrocktexas.gov.

