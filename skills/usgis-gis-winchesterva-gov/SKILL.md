# gis.winchesterva.gov

Public records and map data published by gis.winchesterva.gov in the United States: Building Footprints, Storm Structures.

- **Category:** government
- **Website:** https://gis.winchesterva.gov/arcgis/rest/services
- **API:** https://gis.winchesterva.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.winchesterva.gov

`government.usgis_gis_winchester_services.list` · `GET /services` · passed 3/3 live tests, ~451 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_winchester_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Storm Structures (gis.winchesterva.gov)

`government.usgis_gis_winchester_top2.get` · `GET /services/Winchester/StormStructures/MapServer/0/query` · passed 3/3 live tests, ~63 ms

This data shows the location of storm structures (inlets, manholes, junction boxes, etc) in the City of Winchester, Virginia.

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
  "action": "government.usgis_gis_winchester_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.winchesterva.gov.

## Not used

- `/services/Winchester/BuildingFootprints/MapServer/0/query`: failed live test: site returned an error

