# Winneshiek County Iowa

Public records and map data published by Winneshiek County Iowa in the United States: AddressesPublic view, GPSd Signs on the Prairie Farmer Trail.

- **Category:** government
- **Website:** https://services2.arcgis.com/IwgfhtT0PgoXVtxM/arcgis/rest/services
- **API:** https://services2.arcgis.com/IwgfhtT0PgoXVtxM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Winneshiek County Iowa

`government.usgis_winneshiek_cou_services.list` · `GET /services` · passed 3/3 live tests, ~841 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_winneshiek_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AddressesPublic view (Winneshiek County Iowa)

`government.usgis_winneshiek_cou_top1.get` · `GET /services/AddressesPublic_view/FeatureServer/1/query` · passed 3/3 live tests, ~122 ms

This is a public view layer of the address publishing feature service. It is maintained for use in public applications requiring county address points.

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
  "action": "government.usgis_winneshiek_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GPSd Signs on the Prairie Farmer Trail (Winneshiek County Iowa)

`government.usgis_winneshiek_cou_top2.get` · `GET /services/GPSd_Signs_on_the_Prairie_Farmer_Trail/FeatureServer/0/query` · passed 3/3 live tests, ~145 ms

GPS'd Signs on the Prairie Farmer Trail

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
  "action": "government.usgis_winneshiek_cou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Winneshiek County Iowa

`government.usgis_winneshiek_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~43 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AddressesPublic_view"` |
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
  "action": "government.usgis_winneshiek_cou_rows.get",
  "inputs": {
    "service": "AddressesPublic_view",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

