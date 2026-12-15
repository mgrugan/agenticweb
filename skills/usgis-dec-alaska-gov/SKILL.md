# dec.alaska.gov

Public records and map data published by dec.alaska.gov in the United States: Alaska DEC Contaminated Sites, Alaska DEC PFAS Sites.

- **Category:** government
- **Website:** https://dec.alaska.gov/arcgis/rest/services
- **API:** https://dec.alaska.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by dec.alaska.gov

`government.usgis_dec_alaska_services.list` · `GET /services` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dec_alaska_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Alaska DEC Contaminated Sites (dec.alaska.gov)

`government.usgis_dec_alaska_top1.get` · `GET /services/SPAR/Contaminated_Sites/FeatureServer/1/query` · passed 3/3 live tests, ~438 ms

Alaska Regulated Contaminated Sites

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
  "action": "government.usgis_dec_alaska_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Alaska DEC PFAS Sites (dec.alaska.gov)

`government.usgis_dec_alaska_top2.get` · `GET /services/SPAR/PFAS_Sites/FeatureServer/2/query` · passed 3/3 live tests, ~298 ms

Alaska PFAS sites as a filtered subset of Alaska Regulated Contaminated Sites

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
  "action": "government.usgis_dec_alaska_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://dec.alaska.gov.

