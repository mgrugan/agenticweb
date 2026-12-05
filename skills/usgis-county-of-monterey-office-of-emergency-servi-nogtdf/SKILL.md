# County of Monterey Office of Emergency Services

Public records and map data published by County of Monterey Office of Emergency Services in the United States: Traffic Advisory public, Road Closures public, Fire Evacuation Areas Public.

- **Category:** government
- **Website:** https://services2.arcgis.com/nOGTdfb4kF4dZljH/arcgis/rest/services
- **API:** https://services2.arcgis.com/nOGTdfb4kF4dZljH/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County of Monterey Office of Emergenc…

`government.usgis_county_of_mont_services.list` · `GET /services` · passed 3/3 live tests, ~1400 ms

List the map data services published by County of Monterey Office of Emergency Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_of_mont_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Traffic Advisory public (County of Monterey Office of Emergency Services)

`government.usgis_county_of_mont_top1.get` · `GET /services/Traffic_Advisory_public/FeatureServer/0/query` · passed 3/3 live tests, ~60 ms

Locations of roads within unincorporated Monterey County, CA that are under traffic advisory, according to Monterey County RMA-Public Works.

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
  "action": "government.usgis_county_of_mont_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Closures public (County of Monterey Office of Emergency Services)

`government.usgis_county_of_mont_top2.get` · `GET /services/Road_Closures_public/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Locations of roads within unincorporated Monterey County, CA that are closed, according to Monterey County RMA-Public Works.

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
  "action": "government.usgis_county_of_mont_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by County of Monterey Office of Emerge…

`government.usgis_county_of_mont_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

Get rows from any data layer published by County of Monterey Office of Emergency Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Traffic_Advisory_public"` |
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
  "action": "government.usgis_county_of_mont_rows.get",
  "inputs": {
    "service": "Traffic_Advisory_public",
    "layer": 0,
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

- `/services/Fire_Evacuation_Areas2_Public/FeatureServer/0/query`: failed live test: site returned an error

