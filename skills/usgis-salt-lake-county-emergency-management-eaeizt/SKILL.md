# Salt Lake County Emergency Management

Public records and map data published by Salt Lake County Emergency Management in the United States: 2026 Fireworks Restrictions, Salt Lake County Schools, critical facilties hazards.

- **Category:** government
- **Website:** https://services2.arcgis.com/EaEIzTgSTIYutToR/arcgis/rest/services
- **API:** https://services2.arcgis.com/EaEIzTgSTIYutToR/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Salt Lake County Emergency Management

`government.usgis_salt_lake_coun_services.list` · `GET /services` · passed 3/3 live tests, ~279 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_salt_lake_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2026 Fireworks Restrictions (Salt Lake County Emergency Management)

`government.usgis_salt_lake_coun_top1.get` · `GET /services/2026_Fireworks_Restrictions/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

2026 fireworks restrictions for Salt Lake County and Eagle Mountain in Utah County.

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
  "action": "government.usgis_salt_lake_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Critical facilties hazards (Salt Lake County Emergency Management)

`government.usgis_salt_lake_coun_top3.get` · `GET /services/critical_facilties_hazards/FeatureServer/0/query` · passed 3/3 live tests, ~59 ms

Critical facilities and hazards used for the Salt Lake County HMP update and associated StoryMap. Data is only guaranteed to be accurate to the time that the HMP maps were printed.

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
  "action": "government.usgis_salt_lake_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Salt Lake County Emergency Management

`government.usgis_salt_lake_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~6 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"2026_Fireworks_Restrictions"` |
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
  "action": "government.usgis_salt_lake_coun_rows.get",
  "inputs": {
    "service": "2026_Fireworks_Restrictions",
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

- `/services/SLCO_Schools/FeatureServer/0/query`: failed live test: site returned an error

