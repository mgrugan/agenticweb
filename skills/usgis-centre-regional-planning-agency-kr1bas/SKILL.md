# Centre Regional Planning Agency

Public records and map data published by Centre Regional Planning Agency in the United States: AGOL CRZoningDistricts, CR Bikeways, Centre Region Solar Info WFL1.

- **Category:** government
- **Website:** https://services7.arcgis.com/Kr1baS89p5maegub/arcgis/rest/services
- **API:** https://services7.arcgis.com/Kr1baS89p5maegub/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Centre Regional Planning Agency

`government.usgis_centre_regiona_services.list` · `GET /services` · passed 3/3 live tests, ~227 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_centre_regiona_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AGOL CRZoningDistricts (Centre Regional Planning Agency)

`government.usgis_centre_regiona_top1.get` · `GET /services/AGOL_CRZoningDistricts/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

Zoning Districts of the Centre Region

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
  "action": "government.usgis_centre_regiona_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CR Bikeways (Centre Regional Planning Agency)

`government.usgis_centre_regiona_top2.get` · `GET /services/CR_Bikeways/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Bike paths in the Centre Region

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
  "action": "government.usgis_centre_regiona_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Centre Region Solar Info WFL1 (Centre Regional Planning Agency)

`government.usgis_centre_regiona_top3.get` · `GET /services/Centre_Region_Solar_Info_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Web layer to help citizens find more information on the Centre Region's Go Solar program.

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
  "action": "government.usgis_centre_regiona_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Centre Regional Planning Agency

`government.usgis_centre_regiona_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AGOL_CRZoningDistricts"` |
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
  "action": "government.usgis_centre_regiona_rows.get",
  "inputs": {
    "service": "AGOL_CRZoningDistricts",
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

