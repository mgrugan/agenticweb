# alphagis.alpharetta.ga.us

Public records and map data published by alphagis.alpharetta.ga.us in the United States: OpenData PS, Public Safety Open Data (Full Set).

- **Category:** government
- **Website:** https://alphagis.alpharetta.ga.us/arcgis/rest/services
- **API:** https://alphagis.alpharetta.ga.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by alphagis.alpharetta.ga.us

`government.usgis_alphagis_alpha_services.list` · `GET /services` · passed 3/3 live tests, ~78 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_alphagis_alpha_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OpenData PS (alphagis.alpharetta.ga.us)

`government.usgis_alphagis_alpha_top1.get` · `GET /services/OpenData/OpenData_PS/FeatureServer/0/query` · passed 3/3 live tests, ~393 ms

OpenData PS, published by alphagis.alpharetta.ga.us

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
  "action": "government.usgis_alphagis_alpha_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Safety Open Data (Full Set) (alphagis.alpharetta.ga.us)

`government.usgis_alphagis_alpha_top2.get` · `GET /services/OpenData/OpenData_PS_Full/FeatureServer/0/query` · passed 3/3 live tests, ~393 ms

Public Safety Open Data (Full Set), published by alphagis.alpharetta.ga.us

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
  "action": "government.usgis_alphagis_alpha_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://alphagis.alpharetta.ga.us.

