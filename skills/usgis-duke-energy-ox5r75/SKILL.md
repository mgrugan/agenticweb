# Duke Energy

Public records and map data published by Duke Energy in the United States: Duke Energy Distribution Outages Public, DukeTransmissionEasements, Duke Energy Distributed Generation ("DG") Locational Guidance Analysis 2023.

- **Category:** government
- **Website:** https://services3.arcgis.com/oX5r75R7mapdoI2F/arcgis/rest/services
- **API:** https://services3.arcgis.com/oX5r75R7mapdoI2F/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Duke Energy

`government.usgis_duke_energy_ox_services.list` · `GET /services` · passed 3/3 live tests, ~147 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_duke_energy_ox_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Duke Energy Distribution Outages Public (Duke Energy)

`government.usgis_duke_energy_ox_top1.get` · `GET /services/Duke_Energy_Distribution_Outages_Public/FeatureServer/0/query` · passed 3/3 live tests, ~53 ms

Duke Energy Distribution Outages for public use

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
  "action": "government.usgis_duke_energy_ox_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DukeTransmissionEasements (Duke Energy)

`government.usgis_duke_energy_ox_top2.get` · `GET /services/DukeTransmission/FeatureServer/0/query` · passed 3/3 live tests, ~68 ms

Duke Energy electric and natural gas transmission line easements.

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
  "action": "government.usgis_duke_energy_ox_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Duke Energy Distributed Generation ("DG") Locational Guidance Analysis 2023 (…

`government.usgis_duke_energy_ox_top3.get` · `GET /services/Duke_Energy_Distributed_Guidance_2023/FeatureServer/3/query` · passed 3/3 live tests, ~84 ms

The Duke Energy Distributed Generation (“DG”) Locational Guidance Analysis (as of February 2023)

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
  "action": "government.usgis_duke_energy_ox_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Duke Energy

`government.usgis_duke_energy_ox_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Duke_Energy_Distribution_Outages_Public"` |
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
  "action": "government.usgis_duke_energy_ox_rows.get",
  "inputs": {
    "service": "Duke_Energy_Distribution_Outages_Public",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

