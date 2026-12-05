# Utah Inland Port Authority

Public records and map data published by Utah Inland Port Authority in the United States: Railroads in Utah, Northwest Quadrant Project Area, Mountain View Corridor: Future Interstate 80 Connection.

- **Category:** government
- **Website:** https://services6.arcgis.com/1wGe9OtOPvKepFKv/arcgis/rest/services
- **API:** https://services6.arcgis.com/1wGe9OtOPvKepFKv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Utah Inland Port Authority

`government.usgis_utah_inland_po_services.list` · `GET /services` · passed 3/3 live tests, ~239 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_utah_inland_po_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Railroads in Utah (Utah Inland Port Authority)

`government.usgis_utah_inland_po_top1.get` · `GET /services/Railroad_Infrastructure_in_Utah/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

Updated layer of Utah's proposed, existing, disused, and abandoned railroad infrastructure. Includes a full description of railroad mainlines, sidings, yards, spurs, and branches.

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
  "action": "government.usgis_utah_inland_po_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Northwest Quadrant Project Area (Utah Inland Port Authority)

`government.usgis_utah_inland_po_top2.get` · `GET /services/Inland_Port_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

Official Utah Inland Port boundary as delineated in HB 2001 of the 2018 Utah Legislative Session.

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
  "action": "government.usgis_utah_inland_po_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mountain View Corridor: Future Interstate 80 Connection (Utah Inland Port Aut…

`government.usgis_utah_inland_po_top3.get` · `GET /services/Mountain_View_Corridor_Freeway_Alignment/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Details the future freeway alignment of the Mountain View Corridor from Utah S.R. 201 to Interstate 80.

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
  "action": "government.usgis_utah_inland_po_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Utah Inland Port Authority

`government.usgis_utah_inland_po_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~42 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Railroad_Infrastructure_in_Utah"` |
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
  "action": "government.usgis_utah_inland_po_rows.get",
  "inputs": {
    "service": "Railroad_Infrastructure_in_Utah",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

