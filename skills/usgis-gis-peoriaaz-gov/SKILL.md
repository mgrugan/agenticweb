# gis.peoriaaz.gov

Public records and map data published by gis.peoriaaz.gov in the United States: CityLimits, Council Districts.

- **Category:** government
- **Website:** https://gis.peoriaaz.gov/arcgis/rest/services
- **API:** https://gis.peoriaaz.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.peoriaaz.gov

`government.usgis_gis_peoriaaz_services.list` · `GET /services` · passed 3/3 live tests, ~92 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_peoriaaz_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CityLimits (gis.peoriaaz.gov)

`government.usgis_gis_peoriaaz_top1.get` · `GET /services/Annexation/CityLimits/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Peoria City Limits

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
  "action": "government.usgis_gis_peoriaaz_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Council Districts (gis.peoriaaz.gov)

`government.usgis_gis_peoriaaz_top2.get` · `GET /services/BaseMap/Council_Districts/FeatureServer/1/query` · passed 3/3 live tests, ~93 ms

Current City of Peoria Council District Boundary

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
  "action": "government.usgis_gis_peoriaaz_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.peoriaaz.gov.

