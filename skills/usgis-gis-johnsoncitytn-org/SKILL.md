# gis.johnsoncitytn.org

Public records and map data published by gis.johnsoncitytn.org in the United States: Parcels, County Boundaries.

- **Category:** government
- **Website:** https://gis.johnsoncitytn.org/arcgis/rest/services
- **API:** https://gis.johnsoncitytn.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.johnsoncitytn.org

`government.usgis_gis_johnsoncit_services.list` · `GET /services` · passed 3/3 live tests, ~74 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_johnsoncit_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (gis.johnsoncitytn.org)

`government.usgis_gis_johnsoncit_top1.get` · `GET /services/ParcelPublishing/TaxParcels/MapServer/0/query` · passed 3/3 live tests, ~174 ms

Property boundaries for Washington, Carter, Sullivan, and Unicoi Counties.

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
  "action": "government.usgis_gis_johnsoncit_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Boundaries (gis.johnsoncitytn.org)

`government.usgis_gis_johnsoncit_top2.get` · `GET /services/AdministrativeArea/CountyBoundaries/MapServer/0/query` · passed 3/3 live tests, ~424 ms

County boundaries in Eastern Tennessee.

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
  "action": "government.usgis_gis_johnsoncit_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.johnsoncitytn.org.

