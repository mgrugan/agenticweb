# City of Maple Grove

Public records and map data published by City of Maple Grove in the United States: Municipal Boundary, MapleGroveParcels, RecyclingZones.

- **Category:** government
- **Website:** https://services2.arcgis.com/UkDoq2fZJIfKR4NN/arcgis/rest/services
- **API:** https://services2.arcgis.com/UkDoq2fZJIfKR4NN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Maple Grove

`government.usgis_city_of_maple_services.list` · `GET /services` · passed 3/3 live tests, ~497 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_maple_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MapleGroveParcels (City of Maple Grove)

`government.usgis_city_of_maple_top2.get` · `GET /services/MapleGroveParcels/FeatureServer/0/query` · passed 3/3 live tests, ~68 ms

Maple Grove Parcels - updated August 4, 2026.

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
  "action": "government.usgis_city_of_maple_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RecyclingZones (City of Maple Grove)

`government.usgis_city_of_maple_top3.get` · `GET /services/RecyclingZones/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

Recycling and Waste Disposal Information for Maple Grove.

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
  "action": "government.usgis_city_of_maple_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Municipal_Boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

