# Waukesha County Land Information Office

Public records and map data published by Waukesha County Land Information Office in the United States: Web Tax Parcel, Nursing Homes, DNR Wetlands Greater than .25 Acres.

- **Category:** government
- **Website:** https://gis.waukeshacounty.gov/host/rest/services
- **API:** https://gis.waukeshacounty.gov/host/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Waukesha County Land Information Office

`government.usgis_gis_waukeshaco_services.list` · `GET /services` · passed 3/3 live tests, ~88 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_waukeshaco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Web Tax Parcel (Waukesha County Land Information Office)

`government.usgis_gis_waukeshaco_top1.get` · `GET /services/Web_Tax_Parcel/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Waukesha County Tax Parcel View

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
  "action": "government.usgis_gis_waukeshaco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Nursing Homes (Waukesha County Land Information Office)

`government.usgis_gis_waukeshaco_top2.get` · `GET /services/EmergencyManagement/MapServer/0/query` · passed 3/3 live tests, ~99 ms

Nursing Homes, published by Waukesha County Land Information Office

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
  "action": "government.usgis_gis_waukeshaco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DNR Wetlands Greater than .25 Acres (Waukesha County Land Information Office)

`government.usgis_gis_waukeshaco_top3.get` · `GET /services/Environmental/MapServer/1/query` · passed 3/3 live tests, ~130 ms

Data was mapped by SEWRPC and Wisconsin DNR using aerial photography and field verification. Date of currency is around 2015.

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
  "action": "government.usgis_gis_waukeshaco_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Waukesha County Land Information Of…

`government.usgis_gis_waukeshaco_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~90 ms

Get rows from any data layer published by Waukesha County Land Information Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Web_Tax_Parcel"` |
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
  "action": "government.usgis_gis_waukeshaco_rows.get",
  "inputs": {
    "service": "Web_Tax_Parcel",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.waukeshacounty.gov.

