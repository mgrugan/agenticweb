# gis.njtpa.org

Public records and map data published by gis.njtpa.org in the United States: NJTPA Enviromental, EJScreen New Jersey, 2021, Middlesex Zoning Base (2017).

- **Category:** government
- **Website:** https://gis.njtpa.org/server/rest/services
- **API:** https://gis.njtpa.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.njtpa.org

`government.usgis_gis_njtpa_services.list` · `GET /services` · passed 3/3 live tests, ~73 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_njtpa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NJTPA Enviromental (gis.njtpa.org)

`government.usgis_gis_njtpa_top1.get` · `GET /services/Environmental/Environmental/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

NJTPA Enviromental, published by gis.njtpa.org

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
  "action": "government.usgis_gis_njtpa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EJScreen New Jersey, 2021 (gis.njtpa.org)

`government.usgis_gis_njtpa_top2.get` · `GET /services/SHSP/EJScreen_NJ_PA/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

EJScreen New Jersey, 2021, published by gis.njtpa.org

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
  "action": "government.usgis_gis_njtpa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Middlesex Zoning Base (2017) (gis.njtpa.org)

`government.usgis_gis_njtpa_top3.get` · `GET /services/LandUse/NJTPA_Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

The Middlesex County zoning GIS dataset was developed for several purposes. 1) Replace manual maps and mapping techniques with electronically generated maps and methods. 2) Standardize zoning maps, which are legally adopted by municipalities, and therefore exhibit varying levels of detail, accuracy,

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
  "action": "government.usgis_gis_njtpa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.njtpa.org.

