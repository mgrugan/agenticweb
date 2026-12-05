# Morgan County GIS

Public records and map data published by Morgan County GIS in the United States: MorganDigitalTaxMaps, Tax Parcels.

- **Category:** government
- **Website:** https://services3.arcgis.com/95PFahBF8eyGEfuc/arcgis/rest/services
- **API:** https://services3.arcgis.com/95PFahBF8eyGEfuc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Morgan County GIS

`government.usgis_morgan_county_services.list` · `GET /services` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_morgan_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MorganDigitalTaxMaps (Morgan County GIS)

`government.usgis_morgan_county_top1.get` · `GET /services/MorganDigitialTaxMaps/FeatureServer/0/query` · passed 3/3 live tests, ~217 ms

Morgan County Tax Maps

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
  "action": "government.usgis_morgan_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tax Parcels (Morgan County GIS)

`government.usgis_morgan_county_top2.get` · `GET /services/TaxParcels/FeatureServer/0/query` · passed 3/3 live tests, ~168 ms

Morgan County Tax Parcels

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
  "action": "government.usgis_morgan_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Morgan County GIS

`government.usgis_morgan_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~169 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MorganDigitialTaxMaps"` |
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
  "action": "government.usgis_morgan_county_rows.get",
  "inputs": {
    "service": "MorganDigitialTaxMaps",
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

