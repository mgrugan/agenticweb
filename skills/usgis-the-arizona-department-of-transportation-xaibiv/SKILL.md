# The Arizona Department of Transportation

Public records and map data published by The Arizona Department of Transportation in the United States: ThirdPartyLocations, Professional Driving Schools, Port of Entries.

- **Category:** government
- **Website:** https://services1.arcgis.com/XAiBIVuto7zeZj1B/arcgis/rest/services
- **API:** https://services1.arcgis.com/XAiBIVuto7zeZj1B/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by The Arizona Department of Transportation

`government.usgis_the_arizona_de_services.list` · `GET /services` · passed 3/3 live tests, ~307 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_the_arizona_de_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ThirdPartyLocations (The Arizona Department of Transportation)

`government.usgis_the_arizona_de_top1.get` · `GET /services/ThirdPartyLocations/FeatureServer/0/query` · passed 3/3 live tests, ~53 ms

This map shows the location of Arizona MVD offices and Authorized Third Party Locations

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
  "action": "government.usgis_the_arizona_de_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by The Arizona Department of Transport…

`government.usgis_the_arizona_de_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~46 ms

Get rows from any data layer published by The Arizona Department of Transportation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ThirdPartyLocations"` |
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
  "action": "government.usgis_the_arizona_de_rows.get",
  "inputs": {
    "service": "ThirdPartyLocations",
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

- `/services/Professional_Driving_Schools/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Port_of_Entries/FeatureServer/0/query`: failed live test: site returned an error

