# rockgis.co.rock.wi.us

Public records and map data published by rockgis.co.rock.wi.us in the United States: Tax Parcel Layer, Sections, Address Points.

- **Category:** government
- **Website:** https://rockgis.co.rock.wi.us/rockpub/rest/services
- **API:** https://rockgis.co.rock.wi.us/rockpub/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by rockgis.co.rock.wi.us

`government.usgis_rockgis_rock_w_services.list` · `GET /services` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_rockgis_rock_w_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tax Parcel Layer (rockgis.co.rock.wi.us)

`government.usgis_rockgis_rock_w_top1.get` · `GET /services/TaxParcels/Tax_Parcel_Layer/FeatureServer/26/query` · passed 3/3 live tests, ~492 ms

The Tax Parcels Layer is to assist the Assessors in value determinations of Real Property in Rock County, outside of the Cities of Beloit and Janesville. This layer includes the owner and property information.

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
  "action": "government.usgis_rockgis_rock_w_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sections (rockgis.co.rock.wi.us)

`government.usgis_rockgis_rock_w_top2.get` · `GET /services/CadastralReference/Sections/FeatureServer/9/query` · passed 3/3 live tests, ~428 ms

This County Section Lines layer functions as an overlay layer for the Rock County Land Information web map.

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
  "action": "government.usgis_rockgis_rock_w_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Address Points (rockgis.co.rock.wi.us)

`government.usgis_rockgis_rock_w_top3.get` · `GET /services/Addressing/Addresses_/FeatureServer/4/query` · passed 3/3 live tests, ~774 ms

A current, uniform address point dataset that includes all cities, towns and villages within Rock County is needed to identify addressed structures, which includes but is not limited to: residences, businesses, parks, landmarks, cemeteries, technology structures. This dataset is to be used only as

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
  "action": "government.usgis_rockgis_rock_w_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://rockgis.co.rock.wi.us.

