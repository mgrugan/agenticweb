# Genesee County GIS Department

Public records and map data published by Genesee County GIS Department in the United States: RoadCenterlines Oct2023, Livingston County Parcels, GC Parcels.

- **Category:** government
- **Website:** https://services2.arcgis.com/PrYwGqAi1wKjoFb1/arcgis/rest/services
- **API:** https://services2.arcgis.com/PrYwGqAi1wKjoFb1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Genesee County GIS Department

`government.usgis_genesee_county_services.list` · `GET /services` · passed 3/3 live tests, ~232 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_genesee_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RoadCenterlines Oct2023 (Genesee County GIS Department)

`government.usgis_genesee_county_top1.get` · `GET /services/RoadCenterlines_Oct2023/FeatureServer/0/query` · passed 3/3 live tests, ~134 ms

General reference for street centerlines for mapping, geocoding and routing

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
  "action": "government.usgis_genesee_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Livingston County Parcels (Genesee County GIS Department)

`government.usgis_genesee_county_top2.get` · `GET /services/Livingston_County_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~235 ms

Data to create parcel maps, perform analysis, and other tax parcel related tasks.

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
  "action": "government.usgis_genesee_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GC Parcels (Genesee County GIS Department)

`government.usgis_genesee_county_top3.get` · `GET /services/Parcels2025County/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Primary parcel reference layer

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
  "action": "government.usgis_genesee_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Genesee County GIS Department

`government.usgis_genesee_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RoadCenterlines_Oct2023"` |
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
  "action": "government.usgis_genesee_county_rows.get",
  "inputs": {
    "service": "RoadCenterlines_Oct2023",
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

