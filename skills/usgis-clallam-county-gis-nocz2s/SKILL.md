# Clallam County GIS

Public records and map data published by Clallam County GIS in the United States: Parcel Published Public, FEMA FIRM Grouped Service, Preliminary FEMA FIRM Grouped Layer.

- **Category:** government
- **Website:** https://services8.arcgis.com/noCZ2SM2C0rVag8y/arcgis/rest/services
- **API:** https://services8.arcgis.com/noCZ2SM2C0rVag8y/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Clallam County GIS

`government.usgis_clallam_county_services.list` · `GET /services` · passed 3/3 live tests, ~254 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_clallam_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel Published Public (Clallam County GIS)

`government.usgis_clallam_county_top1.get` · `GET /services/Parcel_Published_Public/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Parcels within Clallam County. Does not include landowner information.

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
  "action": "government.usgis_clallam_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FEMA FIRM Grouped Service (Clallam County GIS)

`government.usgis_clallam_county_top2.get` · `GET /services/FEMA_FIRM_Grouped_Service/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

FEMA FIRM is a grouped service displays adopted cross sections and flood hazard areas effective date 4/23/2025.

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
  "action": "government.usgis_clallam_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Preliminary FEMA FIRM Grouped Layer (Clallam County GIS)

`government.usgis_clallam_county_top3.get` · `GET /services/Preliminary_FEMA_FIRM_Grouped_Layer/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Preliminary FEMA FIRM is a grouped service displays revised preliminary cross sections and flood hazard areas updated as of January 31, 2025.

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
  "action": "government.usgis_clallam_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Clallam County GIS

`government.usgis_clallam_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcel_Published_Public"` |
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
  "action": "government.usgis_clallam_county_rows.get",
  "inputs": {
    "service": "Parcel_Published_Public",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

