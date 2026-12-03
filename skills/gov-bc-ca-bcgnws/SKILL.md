# BC Geographical Names Web Service - REST

This REST API provides searchable access to information about geographical names in the province of British Columbia, including name status and details about the corresponding geographic feature. Please note that you may experience issues when submitting requests to the delivery or test environment 

- **Category:** data
- **Website:** https://www2.gov.bc.ca/gov/content?id=A3C60F17CE934B1ABFA366F28C66E370
- **API:** https://apps.gov.bc.ca/pub/bcgnws
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get all feature categories

`data.gov_bc_ca_bcgnws_feature_taxonomy.list` · `GET /featureCategories` · passed 3/3 live tests, ~102 ms

Gets a list of all feature categories used by the BC Geographical Names Information System (BCGNIS). Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types. A type is a subset of a category, and a category is a subset of a class.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `outputFormat` | yes | string (json, xml) | `"json"` |

Example:

```json
{
  "action": "data.gov_bc_ca_bcgnws_feature_taxonomy.list",
  "inputs": {
    "outputFormat": "json"
  }
}
```

### Get all feature classes

`data.gov_bc_ca_bcgnws_feature_taxonomy2.list` · `GET /featureClasses` · passed 3/3 live tests, ~848 ms

Gets a list of all feature classes used by the BC Geographical Names Information System (BCGNIS). Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types. A type is a subset of a category, and a category is a subset of a class.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `outputFormat` | yes | string (json, xml) | `"json"` |

Example:

```json
{
  "action": "data.gov_bc_ca_bcgnws_feature_taxonomy2.list",
  "inputs": {
    "outputFormat": "json"
  }
}
```

### Get all feature types

`data.gov_bc_ca_bcgnws_feature_taxonomy3.list` · `GET /featureTypes` · passed 3/3 live tests, ~1449 ms

Gets a list of all feature types used by the BC Geographical Names Information System (BCGNIS). Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types. A type is a subset of a category, and a category is a subset of a class.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `outputFormat` | yes | string (json, xml) | `"json"` |

Example:

```json
{
  "action": "data.gov_bc_ca_bcgnws_feature_taxonomy3.list",
  "inputs": {
    "outputFormat": "json"
  }
}
```

### Get all name authorities

`data.gov_bc_ca_bcgnws_name_authority.list` · `GET /nameAuthorities` · passed 3/3 live tests, ~102 ms

Gets a list of all name authorities responsible for naming decisions of the geographical names in the BC Geographical Names Information System (BCGNIS)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `outputFormat` | yes | string (json, xml) | `"json"` |

Example:

```json
{
  "action": "data.gov_bc_ca_bcgnws_name_authority.list",
  "inputs": {
    "outputFormat": "json"
  }
}
```

### Search for names affected by recent naming decision

`data.gov_bc_ca_bcgnws_search.get` · `GET /names/decisions/recent` · passed 3/3 live tests, ~109 ms

Search for information about geographical names affected by naming 'decisions' made by the BC Geographical Names Office (naming authority) within the last X days.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `outputFormat` | yes | string (json, xml, kml, csv) | `"json"` |
| `days` | yes | integer | `30` |
| `featureClass` | no | string |  |
| `featureCategory` | no | string |  |
| `featureType` | no | string |  |
| `sortBy` | no | string (name, featureType, decisionDate) |  |
| `outputSRS` | no | integer (4326, 4269, 3005, 3857, 26907, …) |  |
| `embed` | no | integer (0, 1) |  |
| `outputStyle` | no | string (summary, detail) |  |
| `itemsPerPage` | no | integer |  |
| `startIndex` | no | integer |  |

Example:

```json
{
  "action": "data.gov_bc_ca_bcgnws_search.get",
  "inputs": {
    "outputFormat": "json",
    "days": 30
  }
}
```

### Search for names affected by naming decisions in a given year

`data.gov_bc_ca_bcgnws_search2.get` · `GET /names/decisions/year` · passed 3/3 live tests, ~677 ms

Search for information about geographical names affected by naming 'decisions' made by the BC Geographical Names Office (naming authority) in a given year.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `outputFormat` | yes | string (json, xml, kml, csv) | `"json"` |
| `year` | yes | integer | `2007` |
| `featureClass` | no | string |  |
| `featureCategory` | no | string |  |
| `featureType` | no | string |  |
| `sortBy` | no | string (name, featureType, decisionDate) |  |
| `outputSRS` | no | integer (4326, 4269, 3005, 3857, 26907, …) |  |
| `embed` | no | integer (0, 1) |  |
| `outputStyle` | no | string (summary, detail) |  |
| `itemsPerPage` | no | integer |  |
| `startIndex` | no | integer |  |

Example:

```json
{
  "action": "data.gov_bc_ca_bcgnws_search2.get",
  "inputs": {
    "outputFormat": "json",
    "year": 2007
  }
}
```

## Site map

Crawled 3 page(s) on https://www2.gov.bc.ca.
Forms found: 4 (1 search).

## Not used

- `/names/changes`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/names/near`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/features/{featureId}`: failed live test: not JSON

