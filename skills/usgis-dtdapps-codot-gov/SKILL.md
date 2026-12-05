# dtdapps.codot.gov

Public records and map data published by dtdapps.codot.gov in the United States: Maintenance Sections, Frontage Roads.

- **Category:** government
- **Website:** https://dtdapps.codot.gov/server/rest/services
- **API:** https://dtdapps.codot.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by dtdapps.codot.gov

`government.usgis_dtdapps_codot_services.list` · `GET /services` · passed 3/3 live tests, ~42 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dtdapps_codot_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Maintenance Sections (dtdapps.codot.gov)

`government.usgis_dtdapps_codot_top1.get` · `GET /services/Webapps/open_data_maintenance/FeatureServer/1/query` · passed 3/3 live tests, ~137 ms

Polygon geographic dataset representing the boundaries of CDOT's Maintenance Sections.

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
  "action": "government.usgis_dtdapps_codot_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Frontage Roads (dtdapps.codot.gov)

`government.usgis_dtdapps_codot_top2.get` · `GET /services/Webapps/open_data_sde/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

Polyline features representing frontage roads maintained by CDOT.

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
  "action": "government.usgis_dtdapps_codot_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://dtdapps.codot.gov.

