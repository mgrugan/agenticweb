# City of Mobile GIS Department.

Public records and map data published by City of Mobile GIS Department. in the United States: Watershed Subbasins, NWI Wetlands, Road Centerlines.

- **Category:** government
- **Website:** https://services3.arcgis.com/AcvBA1fcgucsFQvO/arcgis/rest/services
- **API:** https://services3.arcgis.com/AcvBA1fcgucsFQvO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Mobile GIS Department

`government.usgis_city_of_mobile_services.list` · `GET /services` · passed 3/3 live tests, ~183 ms

List the map data services published by City of Mobile GIS Department.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_mobile_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Watershed Subbasins (City of Mobile GIS Department.)

`government.usgis_city_of_mobile_top1.get` · `GET /services/Watershed_Subbasins/FeatureServer/0/query` · passed 3/3 live tests, ~310 ms

Watershed sub basins created for previous Stormwater MS4 permits by the Mobile Group.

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
  "action": "government.usgis_city_of_mobile_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NWI Wetlands (City of Mobile GIS Department.)

`government.usgis_city_of_mobile_top2.get` · `GET /services/NWI_Wetlands/FeatureServer/0/query` · passed 3/3 live tests, ~297 ms

U.S. Fish and Wildlife Service, Division of Habitat and Resouce Conservation - The present goal of the Service is to provide the citizens of the United States...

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
  "action": "government.usgis_city_of_mobile_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Centerlines (City of Mobile GIS Department.)

`government.usgis_city_of_mobile_top3.get` · `GET /services/Road_Centerlines/FeatureServer/0/query` · passed 3/3 live tests, ~256 ms

Center line of all roads in Mobile County.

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
  "action": "government.usgis_city_of_mobile_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Mobile GIS Department

`government.usgis_city_of_mobile_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~57 ms

Get rows from any data layer published by City of Mobile GIS Department.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Watershed_Subbasins"` |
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
  "action": "government.usgis_city_of_mobile_rows.get",
  "inputs": {
    "service": "Watershed_Subbasins",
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

