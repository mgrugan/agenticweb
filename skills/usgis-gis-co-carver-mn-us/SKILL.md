# gis.co.carver.mn.us

Public records and map data published by gis.co.carver.mn.us in the United States: Waconia Parcels, Victoria Land Use.

- **Category:** government
- **Website:** https://gis.co.carver.mn.us/arcgis_ca/rest/services
- **API:** https://gis.co.carver.mn.us/arcgis_ca/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.co.carver.mn.us

`government.usgis_gis_carver_mn_services.list` · `GET /services` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_carver_mn_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Waconia Parcels (gis.co.carver.mn.us)

`government.usgis_gis_carver_mn_top1.get` · `GET /services/Waconia/Waconia_CityGIS_Cadastral/MapServer/5/query` · passed 3/3 live tests, ~465 ms

Parcel data was developed to map and track property boundaries. This dataset consists of parcels in and around the City of Waconia.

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
  "action": "government.usgis_gis_carver_mn_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Victoria Land Use (gis.co.carver.mn.us)

`government.usgis_gis_carver_mn_top2.get` · `GET /services/Victoria/Victoria_Planning_LandUse/FeatureServer/0/query` · passed 3/3 live tests, ~68 ms

City of Victoria land user layers from the City Community Development Department. For use by City staff and for public viewing.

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
  "action": "government.usgis_gis_carver_mn_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.co.carver.mn.us.

