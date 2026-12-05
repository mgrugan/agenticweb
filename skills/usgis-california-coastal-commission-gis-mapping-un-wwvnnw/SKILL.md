# California Coastal Commission GIS/Mapping Unit

Public records and map data published by California Coastal Commission GIS/Mapping Unit in the United States: AGIS MapService 10 16 24, Public Access Points, Coastal Zone Boundary.

- **Category:** government
- **Website:** https://services9.arcgis.com/wwVnNW92ZHUIr0V0/arcgis/rest/services
- **API:** https://services9.arcgis.com/wwVnNW92ZHUIr0V0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Coastal Commission GIS/Map…

`government.usgis_california_coa_services.list` · `GET /services` · passed 3/3 live tests, ~368 ms

List the map data services published by California Coastal Commission GIS/Mapping Unit

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_coa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AGIS MapService 10 16 24 (California Coastal Commission GIS/Mapping Unit)

`government.usgis_california_coa_top1.get` · `GET /services/AGIS_APOSync_MapService_5_3_24/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

AGIS Map Service 10/16/24 SLC Leases updated 7/24 LCPs updated 10/24 CZ Parcels 12/24 Armor Structure Locations 2/2024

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
  "action": "government.usgis_california_coa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Access Points (California Coastal Commission GIS/Mapping Unit)

`government.usgis_california_coa_top2.get` · `GET /services/AccessPoints/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

The Access Points data provides locations on over 1500 public beaches spanning all 15 coastal counties. Each location includes attributes that define the characteristics of that beach, such as dog friendliness and wheelchair accessible.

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
  "action": "government.usgis_california_coa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Coastal Zone Boundary (California Coastal Commission GIS/Mapping Unit)

`government.usgis_california_coa_top3.get` · `GET /services/Coastal_Zone_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

The original 1977 CZB maps were mylar (drafting film) copies of 161 USGS 7.5 minute topographic quadrangles with an inked boundary added. This digital version of the boundary was developed to provide a georeferenced, attributed, cadastral (parcel-based) depiction of the Coastal Zone Boundary for the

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
  "action": "government.usgis_california_coa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California Coastal Commission GIS/M…

`government.usgis_california_coa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

Get rows from any data layer published by California Coastal Commission GIS/Mapping Unit

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AGIS_APOSync_MapService_5_3_24"` |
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
  "action": "government.usgis_california_coa_rows.get",
  "inputs": {
    "service": "AGIS_APOSync_MapService_5_3_24",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

