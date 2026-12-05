# Gaston County Tax Office

Public records and map data published by Gaston County Tax Office in the United States: Commercial Development Story Map Layers, wastewatertreatmentplant, Public Art.

- **Category:** government
- **Website:** https://services7.arcgis.com/R3hvotzf6HmfdzVd/arcgis/rest/services
- **API:** https://services7.arcgis.com/R3hvotzf6HmfdzVd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Gaston County Tax Office

`government.usgis_gaston_county_services.list` · `GET /services` · passed 3/3 live tests, ~203 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gaston_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Commercial Development Story Map Layers (Gaston County Tax Office)

`government.usgis_gaston_county_top1.get` · `GET /services/Commercial_Development_Story_Map_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~386 ms

Commercial Development Story Map Layers, published by Gaston County Tax Office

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
  "action": "government.usgis_gaston_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wastewatertreatmentplant (Gaston County Tax Office)

`government.usgis_gaston_county_top2.get` · `GET /services/wastewatertreatmentplant/FeatureServer/9/query` · passed 3/3 live tests, ~111 ms

It's purpose is to display the parcel boundaries for the Waste Water Treatment Plant geographically.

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
  "action": "government.usgis_gaston_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Art (Gaston County Tax Office)

`government.usgis_gaston_county_top3.get` · `GET /services/Public_Art/FeatureServer/0/query` · passed 3/3 live tests, ~773 ms

Public Art in Mount Holly, NC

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
  "action": "government.usgis_gaston_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Gaston County Tax Office

`government.usgis_gaston_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Commercial_Development_Story_Map_Layers"` |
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
  "action": "government.usgis_gaston_county_rows.get",
  "inputs": {
    "service": "Commercial_Development_Story_Map_Layers",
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

