# Facilities GIS

Public records and map data published by Facilities GIS in the United States: VT Campus Map: Buildings (FeatureService), GenderNeutralRestrooms, EmergencyPhones.

- **Category:** government
- **Website:** https://arcgis-central.gis.vt.edu/arcgis/rest/services
- **API:** https://arcgis-central.gis.vt.edu/arcgis/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Facilities GIS

`government.usgis_arcgis_central_services.list` · `GET /services` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arcgis_central_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### VT Campus Map: Buildings (FeatureService) (Facilities GIS)

`government.usgis_arcgis_central_top1.get` · `GET /services/vtcampusmap/Buildings/FeatureServer/0/query` · passed 3/3 live tests, ~275 ms

Buildings layer for Virginia Tech campus map.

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
  "action": "government.usgis_arcgis_central_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GenderNeutralRestrooms (Facilities GIS)

`government.usgis_arcgis_central_top2.get` · `GET /services/facilities/GenderNeutralRestroomsCollectorMap/FeatureServer/0/query` · passed 3/3 live tests, ~262 ms

Feature service for making edits to the gender-neutral restrooms layer. For use with Collector.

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
  "action": "government.usgis_arcgis_central_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EmergencyPhones (Facilities GIS)

`government.usgis_arcgis_central_top3.get` · `GET /services/vtcampusmap/EmergencyPhones/FeatureServer/0/query` · passed 3/3 live tests, ~272 ms

EmergencyPhones, published by Facilities GIS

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
  "action": "government.usgis_arcgis_central_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://arcgis-central.gis.vt.edu.
Publishes llms.txt.

