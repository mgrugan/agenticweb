# Louisa County Historical Society

Public records and map data published by Louisa County Historical Society in the United States: Hotchkiss1863pts, BaberLouisaVACemeteries, LCHGeoEvents.

- **Category:** government
- **Website:** https://services3.arcgis.com/n8rIEVmcasVbfDZP/arcgis/rest/services
- **API:** https://services3.arcgis.com/n8rIEVmcasVbfDZP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Louisa County Historical Society

`government.usgis_louisa_county_services.list` · `GET /services` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_louisa_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Hotchkiss1863pts (Louisa County Historical Society)

`government.usgis_louisa_county_top1.get` · `GET /services/Hotchkiss1863pts/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Point features from the 1863 C.S.A map of Louisa County Virginia, J Hotchkiss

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
  "action": "government.usgis_louisa_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BaberLouisaVACemeteries (Louisa County Historical Society)

`government.usgis_louisa_county_top2.get` · `GET /services/BaberLouisaVACemeteries/FeatureServer/0/query` · passed 3/3 live tests, ~124 ms

Historic private cemeteries in Louisa County Virginia provided by Pat Baber.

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
  "action": "government.usgis_louisa_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LCHGeoEvents (Louisa County Historical Society)

`government.usgis_louisa_county_top3.get` · `GET /services/LCHGeoEvents/FeatureServer/0/query` · passed 3/3 live tests, ~196 ms

This is a collection of points gathered and presented by the Louisa County Historical Society in order to display events taking place in Louisa County, Virginia.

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
  "action": "government.usgis_louisa_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Louisa County Historical Society

`government.usgis_louisa_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~48 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Hotchkiss1863pts"` |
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
  "action": "government.usgis_louisa_county_rows.get",
  "inputs": {
    "service": "Hotchkiss1863pts",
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

