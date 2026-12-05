# WCGIS and DuPage GIS

Public records and map data published by WCGIS and DuPage GIS in the United States: West Chicago Lots Feature Layer View Public, 2020 WC VotingDistrictPolygons.

- **Category:** government
- **Website:** https://services1.arcgis.com/m5a11YBVmO0IIPPX/arcgis/rest/services
- **API:** https://services1.arcgis.com/m5a11YBVmO0IIPPX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by WCGIS and DuPage GIS

`government.usgis_wcgis_and_dupa_services.list` · `GET /services` · passed 3/3 live tests, ~772 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wcgis_and_dupa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### West Chicago Lots Feature Layer View Public (WCGIS and DuPage GIS)

`government.usgis_wcgis_and_dupa_top1.get` · `GET /services/West_Chicago_Lots_Feature_Layer_View_Public/FeatureServer/2/query` · passed 3/3 live tests, ~168 ms

Lots layer published from ArcPro by Cloudpoint. This is a view layer.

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
  "action": "government.usgis_wcgis_and_dupa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2020 WC VotingDistrictPolygons (WCGIS and DuPage GIS)

`government.usgis_wcgis_and_dupa_top2.get` · `GET /services/2020_WC_VotingDistrictPolygons/FeatureServer/0/query` · passed 3/3 live tests, ~179 ms

Data is from DuPage County (Aug 2020) FTP site, contains voting district areas (County Board Dist, IL State Senate Dist....)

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
  "action": "government.usgis_wcgis_and_dupa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by WCGIS and DuPage GIS

`government.usgis_wcgis_and_dupa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"West_Chicago_Lots_Feature_Layer_View_Public"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_wcgis_and_dupa_rows.get",
  "inputs": {
    "service": "West_Chicago_Lots_Feature_Layer_View_Public",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

