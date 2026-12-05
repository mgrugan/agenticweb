# WA RCO GSRO

Public records and map data published by WA RCO GSRO in the United States: WISC Pet Placement Organizations, WA RCO Funded Projects.

- **Category:** government
- **Website:** https://gismanager.rco.wa.gov/arcgis/rest/services
- **API:** https://gismanager.rco.wa.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by WA RCO GSRO

`government.usgis_gismanager_rco_services.list` · `GET /services` · passed 3/3 live tests, ~122 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gismanager_rco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WISC Pet Placement Organizations (WA RCO GSRO)

`government.usgis_gismanager_rco_top1.get` · `GET /services/WISC/DontLetItLoose/MapServer/0/query` · passed 3/3 live tests, ~1289 ms

Pet Placement Organizations shows owners of unwanted pets in Washington State where they can take their pet to be re-homed, get advice on pet placement, or make better pet care easier (WISC - Don't Let It Loose initiative).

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
  "action": "government.usgis_gismanager_rco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WA RCO Funded Projects (WA RCO GSRO)

`government.usgis_gismanager_rco_top2.get` · `GET /services/RCO_Locations/MapServer/12/query` · passed 3/3 live tests, ~897 ms

WA RCO Funded Projects shows all projects funded by the Washington State Recreation and Conservation Office since inception in 1964.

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
  "action": "government.usgis_gismanager_rco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gismanager.rco.wa.gov.

