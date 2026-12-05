# BOEM / BSEE

Public records and map data published by BOEM / BSEE in the United States: Submerged Lands Act Boundary (BOEM), NGDAID 176 - Outer Continental Shelf Submerged Lands Act Boundary - Pacific Region - West, NGDAID 175 - Outer Continental….

- **Category:** government
- **Website:** https://gis.boem.gov/arcgis/rest/services
- **API:** https://gis.boem.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by BOEM / BSEE

`government.usgis_gis_boem_services.list` · `GET /services` · passed 3/3 live tests, ~751 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_boem_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Submerged Lands Act Boundary (BOEM) (BOEM / BSEE)

`government.usgis_gis_boem_top1.get` · `GET /services/BOEM_BSEE/MMC_Layers/MapServer/0/query` · passed 3/3 live tests, ~422 ms

The SLA boundary defines the seaward limit of a state's submerged lands and the landward boundary of federally managed OCS lands. The official version of the SLA Boundaries can only be found on the BOEM Official Protraction Diagrams (OPDs) or Supplemental Official Protraction Diagrams described belo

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
  "action": "government.usgis_gis_boem_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.boem.gov.

## Not used

- `/services/BOEM_BSEE/POC_Layers/MapServer/0/query`: failed live test: timeout
- `/services/BOEM_BSEE/ATL_Layers/MapServer/0/query`: failed live test: timeout

