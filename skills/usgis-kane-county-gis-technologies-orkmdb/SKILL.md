# Kane County GIS-Technologies

Public records and map data published by Kane County GIS-Technologies in the United States: KaneGIS CountyLayer, Kane Townships, elburnDataDiscovery allData.

- **Category:** government
- **Website:** https://services1.arcgis.com/oRKmdBXD6EbdmVgJ/arcgis/rest/services
- **API:** https://services1.arcgis.com/oRKmdBXD6EbdmVgJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### KaneGIS CountyLayer (Kane County GIS-Technologies)

`government.usgis_kane_county_gi_top1.get` · `GET /services/CountyLayer/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Kane County Illinois County Boundary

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
  "action": "government.usgis_kane_county_gi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Kane Townships (Kane County GIS-Technologies)

`government.usgis_kane_county_gi_top2.get` · `GET /services/Townships_dmz/FeatureServer/0/query` · passed 3/3 live tests, ~656 ms

Kane County Illinois Townships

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
  "action": "government.usgis_kane_county_gi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ElburnDataDiscovery allData (Kane County GIS-Technologies)

`government.usgis_kane_county_gi_top3.get` · `GET /services/elburnDataDiscovery_allData/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Elburn data discovery all data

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
  "action": "government.usgis_kane_county_gi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Kane County GIS-Technologies

`government.usgis_kane_county_gi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CountyLayer"` |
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
  "action": "government.usgis_kane_county_gi_rows.get",
  "inputs": {
    "service": "CountyLayer",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services`: failed live test: unstable response shape

