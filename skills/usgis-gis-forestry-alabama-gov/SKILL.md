# gis.forestry.alabama.gov

Public records and map data published by gis.forestry.alabama.gov in the United States: StateProperty, Weogufka Trails and Points of Interest.

- **Category:** government
- **Website:** https://gis.forestry.alabama.gov/arcgis/rest/services
- **API:** https://gis.forestry.alabama.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.forestry.alabama.gov

`government.usgis_gis_forestry_a_services.list` · `GET /services` · passed 3/3 live tests, ~612 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_forestry_a_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### StateProperty (gis.forestry.alabama.gov)

`government.usgis_gis_forestry_a_top1.get` · `GET /services/AFCEnterprise/StateProperty/FeatureServer/1/query` · passed 3/3 live tests, ~850 ms

This is Alabama Forestry Commission state property boundary layer.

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
  "action": "government.usgis_gis_forestry_a_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Weogufka Trails and Points of Interest (gis.forestry.alabama.gov)

`government.usgis_gis_forestry_a_top2.get` · `GET /services/Hosted/Weogufka/FeatureServer/0/query` · passed 3/3 live tests, ~436 ms

This service contains Weogufka state forest trail lines and points of interest for local recreation and reference.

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
  "action": "government.usgis_gis_forestry_a_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.forestry.alabama.gov.

