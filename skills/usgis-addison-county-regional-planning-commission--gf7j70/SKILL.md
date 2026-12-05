# Addison County Regional Planning Commission (ACRPC)

Public records and map data published by Addison County Regional Planning Commission (ACRPC) in the United States: College lands meeting embeds WFL1, Municipal Properties on or near Water, VT Data - Cornwall Zoning.

- **Category:** government
- **Website:** https://services8.arcgis.com/Gf7J70KyUdpb0dNE/arcgis/rest/services
- **API:** https://services8.arcgis.com/Gf7J70KyUdpb0dNE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Addison County Regional Planning Comm…

`government.usgis_addison_county_services.list` · `GET /services` · passed 3/3 live tests, ~939 ms

List the map data services published by Addison County Regional Planning Commission (ACRPC)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_addison_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### College lands meeting embeds WFL1 (Addison County Regional Planning Commissio…

`government.usgis_addison_county_top1.get` · `GET /services/College_lands_meeting_embeds_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

College lands meeting embeds WFL1, published by Addison County Regional Planning Commission (ACRPC)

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
  "action": "government.usgis_addison_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Municipal Properties on or near Water (Addison County Regional Planning Commi…

`government.usgis_addison_county_top2.get` · `GET /services/Municipal_Properties_on_or_near_Water/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Municipal Properties on or near Water, published by Addison County Regional Planning Commission (ACRPC)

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
  "action": "government.usgis_addison_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Addison County Regional Planning Co…

`government.usgis_addison_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~639 ms

Get rows from any data layer published by Addison County Regional Planning Commission (ACRPC)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"College_lands_meeting_embeds_WFL1"` |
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
  "action": "government.usgis_addison_county_rows.get",
  "inputs": {
    "service": "College_lands_meeting_embeds_WFL1",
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

## Not used

- `/services/VTZONING_Cornwall_poly_zones/FeatureServer/0/query`: failed live test: site returned an error

