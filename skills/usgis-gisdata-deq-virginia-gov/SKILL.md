# gisdata.deq.virginia.gov

Public records and map data published by gisdata.deq.virginia.gov in the United States: Low Income Communities, Rivers (2022 Final WQA IR Assessment).

- **Category:** government
- **Website:** https://gisdata.deq.virginia.gov/arcgis/rest/services
- **API:** https://gisdata.deq.virginia.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisdata.deq.virginia.gov

`government.usgis_gisdata_deq_vi_services.list` · `GET /services` · passed 3/3 live tests, ~291 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisdata_deq_vi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Low Income Communities (gisdata.deq.virginia.gov)

`government.usgis_gisdata_deq_vi_top1.get` · `GET /services/public/VA_Environmental_Justice_Communities/MapServer/3/query` · passed 3/3 live tests, ~203 ms

This data supports the identification of Virginia’s environmental justice communities with additional layers available on the Virginia EJScreen+ Experience Builder for community outreach purposes such as public meetings. It is intended for use by DEQ staff, partner agencies, environmental justice an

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
  "action": "government.usgis_gisdata_deq_vi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Rivers (2022 Final WQA IR Assessment) (gisdata.deq.virginia.gov)

`government.usgis_gisdata_deq_vi_top2.get` · `GET /services/public/EDMA/MapServer/298/query` · passed 3/3 live tests, ~109 ms

Polyline layer of freshwater riverine features within Virginia included in the final 2022 305(b)/303(d) Integrated Report.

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
  "action": "government.usgis_gisdata_deq_vi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisdata.deq.virginia.gov.

