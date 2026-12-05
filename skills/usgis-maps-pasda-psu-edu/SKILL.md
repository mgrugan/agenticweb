# Pennsylvania Fish and Boat Commission

Public records and map data published by Pennsylvania Fish and Boat Commission in the United States: PA Fish & Boat launch locations, Karst Features, PA Geographic Names.

- **Category:** government
- **Website:** https://maps.pasda.psu.edu/arcgis/rest/services
- **API:** https://maps.pasda.psu.edu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pennsylvania Fish and Boat Commission

`government.usgis_maps_pasda_psu_services.list` · `GET /services` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_pasda_psu_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PA Fish & Boat launch locations (Pennsylvania Fish and Boat Commission)

`government.usgis_maps_pasda_psu_top1.get` · `GET /services/pasda/PAFishBoat/MapServer/0/query` · passed 3/3 live tests, ~74 ms

Data is connected to PASDA service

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
  "action": "government.usgis_maps_pasda_psu_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Karst Features (Pennsylvania Fish and Boat Commission)

`government.usgis_maps_pasda_psu_top2.get` · `GET /services/pasda/DCNR2/MapServer/0/query` · passed 3/3 live tests, ~187 ms

Digital data set of mapped karst features in south-central and southeastern Pennsylvania.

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
  "action": "government.usgis_maps_pasda_psu_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.pasda.psu.edu.

## Not used

- `/services/pasda/GNIS/MapServer/0/query`: failed live test: timeout

