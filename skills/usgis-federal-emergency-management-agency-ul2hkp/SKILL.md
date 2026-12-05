# Federal Emergency Management Agency

Public records and map data published by Federal Emergency Management Agency in the United States: bounds 20200909, OtherParcels, NHESO PriorityHabitats.

- **Category:** government
- **Website:** https://services5.arcgis.com/ul2HkPnjmlM1iEE4/arcgis/rest/services
- **API:** https://services5.arcgis.com/ul2HkPnjmlM1iEE4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Federal Emergency Management Agency

`government.usgis_federal_emerge_services.list` · `GET /services` · passed 3/3 live tests, ~226 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_federal_emerge_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Bounds 20200909 (Federal Emergency Management Agency)

`government.usgis_federal_emerge_top1.get` · `GET /services/bounds_20200909/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

This datalayer provides the legistlatively authoritized town boundaries for Pepperell.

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
  "action": "government.usgis_federal_emerge_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OtherParcels (Federal Emergency Management Agency)

`government.usgis_federal_emerge_top2.get` · `GET /services/OtherParcels/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Easements, private right-of-ways, conversation preservation restrictions, and agricultural preservation restrictions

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
  "action": "government.usgis_federal_emerge_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NHESO PriorityHabitats (Federal Emergency Management Agency)

`government.usgis_federal_emerge_top3.get` · `GET /services/NHESO_PriorityHabitats/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

https://www.mass.gov/info-details/massgis-data-nhesp-priority-habitats-of-rare-species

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
  "action": "government.usgis_federal_emerge_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Federal Emergency Management Agency

`government.usgis_federal_emerge_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~28 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"bounds_20200909"` |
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
  "action": "government.usgis_federal_emerge_rows.get",
  "inputs": {
    "service": "bounds_20200909",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

