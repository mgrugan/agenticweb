# Grand Teton National Park - National Park Service

Public records and map data published by Grand Teton National Park - National Park Service in the United States: iNaturalist MuleDeer JH, iNaturalist GrizzlyBear JH, iNaturalist GrayWolf JH.

- **Category:** government
- **Website:** https://services7.arcgis.com/rDhyTkD0Y6kUgvyZ/arcgis/rest/services
- **API:** https://services7.arcgis.com/rDhyTkD0Y6kUgvyZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Grand Teton National Park - National …

`government.usgis_grand_teton_na_services.list` · `GET /services` · passed 3/3 live tests, ~288 ms

List the map data services published by Grand Teton National Park - National Park Service

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_grand_teton_na_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### INaturalist MuleDeer JH (Grand Teton National Park - National Park Service)

`government.usgis_grand_teton_na_top1.get` · `GET /services/iNaturalist_MuleDeer_JH/FeatureServer/16/query` · passed 3/3 live tests, ~95 ms

Research grade mule deer observations recorded in the Jackson Hole, Wyoming area on iNaturalist. Data was downloaded on November 10, 2025. This data is a part of a wildlife observations dashboard created as a part of a graduate school project at the University of Southern California, Spatial Science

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
  "action": "government.usgis_grand_teton_na_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### INaturalist GrizzlyBear JH (Grand Teton National Park - National Park Service)

`government.usgis_grand_teton_na_top2.get` · `GET /services/iNaturalist_GrizzlyBear_JH/FeatureServer/23/query` · passed 3/3 live tests, ~97 ms

Research grade grizzly bear observations recorded in the Jackson Hole, Wyoming area on iNaturalist. Grizzly bear location data is protected, so a location is in the approximate area. Data was downloaded on November 10, 2025. This data is a part of a wildlife observations dashboard created as a part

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
  "action": "government.usgis_grand_teton_na_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### INaturalist GrayWolf JH (Grand Teton National Park - National Park Service)

`government.usgis_grand_teton_na_top3.get` · `GET /services/iNaturalist_GrayWolf_JH/FeatureServer/22/query` · passed 3/3 live tests, ~74 ms

Research grade gray wolf observations recorded in the Jackson Hole, Wyoming area on iNaturalist. Gray wolf location data is protected, so a location is in the approximate area. Data was downloaded on November 10, 2025. This data is a part of a wildlife observations dashboard created as a part of a g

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
  "action": "government.usgis_grand_teton_na_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Grand Teton National Park - Nationa…

`government.usgis_grand_teton_na_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~49 ms

Get rows from any data layer published by Grand Teton National Park - National Park Service

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"iNaturalist_MuleDeer_JH"` |
| `layer` | yes | integer | `16` |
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
  "action": "government.usgis_grand_teton_na_rows.get",
  "inputs": {
    "service": "iNaturalist_MuleDeer_JH",
    "layer": 16,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

