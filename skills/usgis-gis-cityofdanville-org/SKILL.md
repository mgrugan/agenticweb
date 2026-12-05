# gis.cityofdanville.org

Public records and map data published by gis.cityofdanville.org in the United States: Addresses, Streets, Solid Waste.

- **Category:** government
- **Website:** https://gis.cityofdanville.org/arcgis/rest/services
- **API:** https://gis.cityofdanville.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.cityofdanville.org

`government.usgis_gis_cityofdanv_services.list` · `GET /services` · passed 3/3 live tests, ~656 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_cityofdanv_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Addresses (gis.cityofdanville.org)

`government.usgis_gis_cityofdanv_top1.get` · `GET /services/Property/Addresses/FeatureServer/0/query` · passed 3/3 live tests, ~1187 ms

Danville Illinois feature service containing points representing locations of property addresses.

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
  "action": "government.usgis_gis_cityofdanv_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Streets (gis.cityofdanville.org)

`government.usgis_gis_cityofdanv_top2.get` · `GET /services/Transportation/Streets/FeatureServer/2/query` · passed 3/3 live tests, ~798 ms

Danville Illinois feature service containing polylines representing streets and roads.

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
  "action": "government.usgis_gis_cityofdanv_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Solid Waste (gis.cityofdanville.org)

`government.usgis_gis_cityofdanv_top3.get` · `GET /services/PublicWorks/Solid_Waste/FeatureServer/0/query` · passed 3/3 live tests, ~1110 ms

Danville Illinois feature service containing polygons representing solid waste collection days and areas.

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
  "action": "government.usgis_gis_cityofdanv_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.cityofdanville.org.

