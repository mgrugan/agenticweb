# Broward County GIS

Public records and map data published by Broward County GIS in the United States: Opportunity Zones 2019, Wetlands.

- **Category:** government
- **Website:** https://services3.arcgis.com/jE4lvuOFtdtz6Lbl/arcgis/rest/services
- **API:** https://services3.arcgis.com/jE4lvuOFtdtz6Lbl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Broward County GIS

`government.usgis_broward_county_services.list` · `GET /services` · passed 3/3 live tests, ~799 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_broward_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Opportunity Zones 2019 (Broward County GIS)

`government.usgis_broward_county_top1.get` · `GET /services/Opportunity_Zones_2019/FeatureServer/36/query` · passed 3/3 live tests, ~555 ms

Opportunity Zones, as established in the federal Tax Cut and Jobs Act of 2017, encourage long-term investment and job creation in targeted communities by reducing taxes for job creators. Opportunity Zones maintain their designation for 10 years.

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
  "action": "government.usgis_broward_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wetlands (Broward County GIS)

`government.usgis_broward_county_top2.get` · `GET /services/Wetlands/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

The present goal of the Service is to provide the citizens of the United States and its Trust Territories with current geospatially referenced information on the status, extent, characteristics and functions of wetlands, riparian, deepwater and related aquatic habitats in priority areas to promote t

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
  "action": "government.usgis_broward_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Broward County GIS

`government.usgis_broward_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~50 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Opportunity_Zones_2019"` |
| `layer` | yes | integer | `36` |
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
  "action": "government.usgis_broward_county_rows.get",
  "inputs": {
    "service": "Opportunity_Zones_2019",
    "layer": 36,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

