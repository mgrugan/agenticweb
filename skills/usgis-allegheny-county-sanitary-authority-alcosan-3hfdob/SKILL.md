# Allegheny County Sanitary Authority (ALCOSAN)

Public records and map data published by Allegheny County Sanitary Authority (ALCOSAN) in the United States: VignelliTransitHubs, ACSA IWWP AssetData ORT, ServiceArea InOut.

- **Category:** government
- **Website:** https://services5.arcgis.com/3HFDObnpVIG58CwQ/arcgis/rest/services
- **API:** https://services5.arcgis.com/3HFDObnpVIG58CwQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Allegheny County Sanitary Authority (…

`government.usgis_allegheny_coun_services.list` · `GET /services` · passed 3/3 live tests, ~332 ms

List the map data services published by Allegheny County Sanitary Authority (ALCOSAN)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_allegheny_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### VignelliTransitHubs (Allegheny County Sanitary Authority (ALCOSAN))

`government.usgis_allegheny_coun_top1.get` · `GET /services/VignelliTransitHubs/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

NEXTransit Vignelli Transit Hubs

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
  "action": "government.usgis_allegheny_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ACSA IWWP AssetData ORT (Allegheny County Sanitary Authority (ALCOSAN))

`government.usgis_allegheny_coun_top2.get` · `GET /services/ACSA_IWWP_AssetData_ORT/FeatureServer/1/query` · passed 3/3 live tests, ~127 ms

Web layers for ALCOSAN TPMC public construction impacts information program, including Ohio River Tunnels and Structure Footprints.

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
  "action": "government.usgis_allegheny_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ServiceArea InOut (Allegheny County Sanitary Authority (ALCOSAN))

`government.usgis_allegheny_coun_top3.get` · `GET /services/ServiceArea_InOut/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Now v7.1 Edited 4/2017 - Started as version 6_1 - Recent system changes that need to be reflected in the next quarterly DMR model. THIS sheds layer NO LONGER represents THE FILE USED FOR JANUARY 31, 2016 SUBMISSION TO THE AGENCIES RELATED TO THE AGENCY 308 LETTER - Received from ALCOSAN to wade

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
  "action": "government.usgis_allegheny_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Allegheny County Sanitary Authority…

`government.usgis_allegheny_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

Get rows from any data layer published by Allegheny County Sanitary Authority (ALCOSAN)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"VignelliTransitHubs"` |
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
  "action": "government.usgis_allegheny_coun_rows.get",
  "inputs": {
    "service": "VignelliTransitHubs",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

