# City of Bakersfield Technology Service GIS

Public records and map data published by City of Bakersfield Technology Service GIS in the United States: Blue Cart Route, Parcels, Airport Land Use Conformity Plan.

- **Category:** government
- **Website:** https://gis.bakersfieldcity.us/webmaps/rest/services
- **API:** https://gis.bakersfieldcity.us/webmaps/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Bakersfield Technology Servic…

`government.usgis_gis_bakersfiel_services.list` · `GET /services` · passed 3/3 live tests, ~130 ms

List the map data services published by City of Bakersfield Technology Service GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_bakersfiel_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Blue Cart Route (City of Bakersfield Technology Service GIS)

`government.usgis_gis_bakersfiel_top1.get` · `GET /services/General/Solidwaste/MapServer/0/query` · passed 3/3 live tests, ~100 ms

Solid Waste (Refuse) Blue Cart Routes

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
  "action": "government.usgis_gis_bakersfiel_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels (City of Bakersfield Technology Service GIS)

`government.usgis_gis_bakersfiel_top2.get` · `GET /services/General/Cadastre/MapServer/0/query` · passed 3/3 live tests, ~1957 ms

Property subdivisions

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
  "action": "government.usgis_gis_bakersfiel_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Airport Land Use Conformity Plan (City of Bakersfield Technology Service GIS)

`government.usgis_gis_bakersfiel_top3.get` · `GET /services/General/LandUse2/MapServer/0/query` · passed 3/3 live tests, ~557 ms

Prepared using the materials entitles "Kern County Airport Land Use Compatibility Plan"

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
  "action": "government.usgis_gis_bakersfiel_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.bakersfieldcity.us.

