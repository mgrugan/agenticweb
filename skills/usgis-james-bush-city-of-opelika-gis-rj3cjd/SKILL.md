# James Bush City of Opelika GIS

Public records and map data published by James Bush City of Opelika GIS in the United States: Opelika Voting Wards, NodeCodeService2, OpelikaBasemapForFire.

- **Category:** government
- **Website:** https://services7.arcgis.com/rJ3cjDyDh65fslIZ/arcgis/rest/services
- **API:** https://services7.arcgis.com/rJ3cjDyDh65fslIZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by James Bush City of Opelika GIS

`government.usgis_james_bush_cit_services.list` · `GET /services` · passed 3/3 live tests, ~159 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_james_bush_cit_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Opelika Voting Wards (James Bush City of Opelika GIS)

`government.usgis_james_bush_cit_top1.get` · `GET /services/Opelika_Voting_Wards/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

Opelika Alabama map of Voting districts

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
  "action": "government.usgis_james_bush_cit_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NodeCodeService2 (James Bush City of Opelika GIS)

`government.usgis_james_bush_cit_top2.get` · `GET /services/NodeCodeService2/FeatureServer/0/query` · passed 3/3 live tests, ~140 ms

Opelika Street Node and Intersection Node map.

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
  "action": "government.usgis_james_bush_cit_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OpelikaBasemapForFire (James Bush City of Opelika GIS)

`government.usgis_james_bush_cit_top3.get` · `GET /services/OpelikaBasemapForFire/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

Opelika Alabama basemap for Fire maps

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
  "action": "government.usgis_james_bush_cit_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by James Bush City of Opelika GIS

`government.usgis_james_bush_cit_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Opelika_Voting_Wards"` |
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
  "action": "government.usgis_james_bush_cit_rows.get",
  "inputs": {
    "service": "Opelika_Voting_Wards",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

