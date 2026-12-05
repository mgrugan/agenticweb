# Idaho Department of Fish and Game

Public records and map data published by Idaho Department of Fish and Game in the United States: IDFG Fishing and Boating Access Sites - Public, Roadkill Observations, IDFG Family Fishing Waters.

- **Category:** government
- **Website:** https://gisportal-idfg.idaho.gov/hosting/rest/services
- **API:** https://gisportal-idfg.idaho.gov/hosting/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Idaho Department of Fish and Game

`government.usgis_gisportal_idfg_services.list` · `GET /services` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisportal_idfg_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### IDFG Fishing and Boating Access Sites - Public (Idaho Department of Fish and …

`government.usgis_gisportal_idfg_top1.get` · `GET /services/Access/IDFG_Fishing_and_Boating_Access_Sites_Public/FeatureServer/0/query` · passed 3/3 live tests, ~938 ms

Active fishing and boating access sites managed by IDFG.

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
  "action": "government.usgis_gisportal_idfg_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Roadkill Observations (Idaho Department of Fish and Game)

`government.usgis_gisportal_idfg_top2.get` · `GET /services/Roadkill/Roadkill_Observations/FeatureServer/1/query` · passed 3/3 live tests, ~680 ms

Roadkill observations from various sources in the State of Idaho.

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
  "action": "government.usgis_gisportal_idfg_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisportal-idfg.idaho.gov.

## Not used

- `/services/Fisheries/Family_Fishing_Waters/FeatureServer/1/query`: failed live test: site returned an error

