# Winnebago County GIS

Public records and map data published by Winnebago County GIS in the United States: Parcels FC Public View, Parcels Outside FC Public View, MunicipalBoundary COW.

- **Category:** government
- **Website:** https://services8.arcgis.com/QRGgMFUUVpQjjfGd/arcgis/rest/services
- **API:** https://services8.arcgis.com/QRGgMFUUVpQjjfGd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Winnebago County GIS

`government.usgis_winnebago_coun_services.list` · `GET /services` · passed 3/3 live tests, ~188 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_winnebago_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels FC Public View (Winnebago County GIS)

`government.usgis_winnebago_coun_top1.get` · `GET /services/Parcels_FC_Public_View/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Village of Fox Crossing Parcels, downloaded from Winnebago County GIS service:https://wcgis3.co.winnebago.wi.us/wings/rest/services/ParcelPublishing/TaxParcelComposite/MapServer/22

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
  "action": "government.usgis_winnebago_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels Outside FC Public View (Winnebago County GIS)

`government.usgis_winnebago_coun_top2.get` · `GET /services/Parcels_Outside_FC_Public_View/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Village of Fox Crossing Parcels from Winnebago County GIS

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
  "action": "government.usgis_winnebago_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MunicipalBoundary COW (Winnebago County GIS)

`government.usgis_winnebago_coun_top3.get` · `GET /services/MunicipalBoundary_COW/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Polygon boundaries for municipalities across Winnebago, Outagamie, and Calumet Counties in Wisconsin. The service supports boundary reference, planning, and cartographic display.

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
  "action": "government.usgis_winnebago_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Winnebago County GIS

`government.usgis_winnebago_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels_FC_Public_View"` |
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
  "action": "government.usgis_winnebago_coun_rows.get",
  "inputs": {
    "service": "Parcels_FC_Public_View",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

