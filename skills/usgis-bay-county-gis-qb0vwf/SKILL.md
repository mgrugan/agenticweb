# Bay County GIS

Public records and map data published by Bay County GIS in the United States: Address, Parcels, Evacuation Zones.

- **Category:** government
- **Website:** https://services1.arcgis.com/QB0VWfqR9MD4lF0F/arcgis/rest/services
- **API:** https://services1.arcgis.com/QB0VWfqR9MD4lF0F/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bay County GIS

`government.usgis_bay_county_gis_services.list` · `GET /services` · passed 3/3 live tests, ~407 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bay_county_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Address (Bay County GIS)

`government.usgis_bay_county_gis_top1.get` · `GET /services/Address/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

Addresses in Bay County FL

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
  "action": "government.usgis_bay_county_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels (Bay County GIS)

`government.usgis_bay_county_gis_top2.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~40 ms

Parcels as provided by the Bay County Property Appraiser's Office.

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
  "action": "government.usgis_bay_county_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Evacuation Zones (Bay County GIS)

`government.usgis_bay_county_gis_top3.get` · `GET /services/EvacuationZones/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

Evacuation zones in Bay County, FL.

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
  "action": "government.usgis_bay_county_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Bay County GIS

`government.usgis_bay_county_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~92 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Address"` |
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
  "action": "government.usgis_bay_county_gis_rows.get",
  "inputs": {
    "service": "Address",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

