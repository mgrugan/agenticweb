# McLean County GIS Consortium

Public records and map data published by McLean County GIS Consortium in the United States: Parcels Backup, InfrastructureProjects public.

- **Category:** government
- **Website:** https://services3.arcgis.com/8EQ1HhogM827boPC/arcgis/rest/services
- **API:** https://services3.arcgis.com/8EQ1HhogM827boPC/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by McLean County GIS Consortium

`government.usgis_mclean_county_services.list` · `GET /services` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mclean_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels Backup (McLean County GIS Consortium)

`government.usgis_mclean_county_top1.get` · `GET /services/Parcels_Backup/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

MCGIS Parcels backup feature layer.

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
  "action": "government.usgis_mclean_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### InfrastructureProjects public (McLean County GIS Consortium)

`government.usgis_mclean_county_top2.get` · `GET /services/InfrastructureProjects_public_3ee04a974bbf470d9d9e6b3a05a2e5ab/FeatureServer/0/query` · passed 3/3 live tests, ~149 ms

A feature layer view of InfrastructureProjects used to provide public access.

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
  "action": "government.usgis_mclean_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by McLean County GIS Consortium

`government.usgis_mclean_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels_Backup"` |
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
  "action": "government.usgis_mclean_county_rows.get",
  "inputs": {
    "service": "Parcels_Backup",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

