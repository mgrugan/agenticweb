# Town of Mountain Village GIS Department

Public records and map data published by Town of Mountain Village GIS Department in the United States: Parcel Join Output, Mountain Village Hiking and Biking Trails, Mountain Village HOAs.

- **Category:** government
- **Website:** https://services3.arcgis.com/Nefdxa42x2DnAd5Z/arcgis/rest/services
- **API:** https://services3.arcgis.com/Nefdxa42x2DnAd5Z/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Mountain Village GIS Department

`government.usgis_town_of_mounta_services.list` · `GET /services` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_mounta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel Join Output (Town of Mountain Village GIS Department)

`government.usgis_town_of_mounta_top1.get` · `GET /services/Parcel_Join_Output/FeatureServer/1/query` · passed 3/3 live tests, ~108 ms

Town of Mountain Village parcels with ownership, legal, and address information collected from San Miguel County Tax Parcels for representing general locations and relative positions.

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
  "action": "government.usgis_town_of_mounta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mountain Village Hiking and Biking Trails (Town of Mountain Village GIS Depar…

`government.usgis_town_of_mounta_top2.get` · `GET /services/Mountain_Village_Hiking_and_Biking_Trails/FeatureServer/1/query` · passed 3/3 live tests, ~184 ms

Mapped hiking and biking trails within Mountain Village and the surrounding areas, supporting recreation, wayfinding, and trail management.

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
  "action": "government.usgis_town_of_mounta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mountain Village HOAs (Town of Mountain Village GIS Department)

`government.usgis_town_of_mounta_top3.get` · `GET /services/Mountain_Village_HOAs/FeatureServer/56/query` · passed 3/3 live tests, ~103 ms

This is NOT a comprehensive list of all existing HOAs in MV.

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
  "action": "government.usgis_town_of_mounta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Mountain Village GIS Depart…

`government.usgis_town_of_mounta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by Town of Mountain Village GIS Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcel_Join_Output"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_town_of_mounta_rows.get",
  "inputs": {
    "service": "Parcel_Join_Output",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

