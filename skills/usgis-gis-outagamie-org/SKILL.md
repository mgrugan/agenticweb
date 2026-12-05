# gis.outagamie.org

Public records and map data published by gis.outagamie.org in the United States: Tax Parcels, 3 Mile Airport HLZO Limit Line.

- **Category:** government
- **Website:** https://gis.outagamie.org/arcgis/rest/services
- **API:** https://gis.outagamie.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.outagamie.org

`government.usgis_gis_outagamie_services.list` · `GET /services` · passed 3/3 live tests, ~45 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_outagamie_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tax Parcels (gis.outagamie.org)

`government.usgis_gis_outagamie_top1.get` · `GET /services/Parcels/Parcels_DOCNUM/MapServer/0/query` · passed 3/3 live tests, ~58 ms

Parcel boundary and property attribute data for a Outagamie County.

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
  "action": "government.usgis_gis_outagamie_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 3 Mile Airport HLZO Limit Line (gis.outagamie.org)

`government.usgis_gis_outagamie_top2.get` · `GET /services/InteractiveMap/ZoningLayers/MapServer/0/query` · passed 3/3 live tests, ~110 ms

3 Mile Airport HLZO Limit Line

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
  "action": "government.usgis_gis_outagamie_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.outagamie.org.

