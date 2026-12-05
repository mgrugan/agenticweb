# arlgis.arlingtonva.us

Public records and map data published by arlgis.arlingtonva.us in the United States: Permit Parking, Refuse Polygons, Address Points.

- **Category:** government
- **Website:** https://arlgis.arlingtonva.us/arcgis/rest/services
- **API:** https://arlgis.arlingtonva.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by arlgis.arlingtonva.us

`government.usgis_arlgis_arlingt_services.list` · `GET /services` · passed 3/3 live tests, ~879 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arlgis_arlingt_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Permit Parking (arlgis.arlingtonva.us)

`government.usgis_arlgis_arlingt_top1.get` · `GET /services/Open_Data/od_Permit_Parking/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

Permit Parking locations.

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
  "action": "government.usgis_arlgis_arlingt_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Refuse Polygons (arlgis.arlingtonva.us)

`government.usgis_arlgis_arlingt_top2.get` · `GET /services/Open_Data/od_Refuse_Polygons/FeatureServer/0/query` · passed 3/3 live tests, ~1714 ms

Areas defining the collection of refuse by the Division of Solid Waste within Arlington County.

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
  "action": "government.usgis_arlgis_arlingt_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Address Points (arlgis.arlingtonva.us)

`government.usgis_arlgis_arlingt_top3.get` · `GET /services/Open_Data/od_Address_Points/FeatureServer/0/query` · passed 3/3 live tests, ~624 ms

Location of addresses in Arlington County. The addresses are property site addresses and not owner mailing addresses.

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
  "action": "government.usgis_arlgis_arlingt_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://arlgis.arlingtonva.us.

