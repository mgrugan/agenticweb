# Datagov Catalog

- **Category:** web
- **Website:** https://catalog.data.gov
- **API:** https://catalog.data.gov
- **robots.txt:** 0 rules apply, crawl delay 10s
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get unique keywords with counts

`web.catalog_data_api.search` · `GET /api/keywords` · passed 3/3 live tests, ~1417 ms

Get a list of the most popular keywords and how often they occur

| Input | Required | Type | Tested with |
|---|---|---|---|
| `size` | no | integer |  |
| `min_count` | no | integer |  |
| `search` | no | string |  |
| `keyword` | no | array |  |

Example:

```json
{
  "action": "web.catalog_data_api.search",
  "inputs": {}
}
```

### Search location display names and ids

`web.catalog_data_api2.search` · `GET /api/locations/search` · passed 3/3 live tests, ~490 ms

For autocomplete, we use an API to search our locations database for the typed query

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `size` | no | integer |  |

Example:

```json
{
  "action": "web.catalog_data_api2.search",
  "inputs": {}
}
```

### Fetch OpenSearch cluster health

`web.catalog_data_api.get` · `GET /api/opensearch/health` · passed 3/3 live tests, ~739 ms

Fetch OpenSearch cluster health.

Example:

```json
{
  "action": "web.catalog_data_api.get",
  "inputs": {}
}
```

### Fetch the list of organizations that have at least one dataset

`web.catalog_data_api.list` · `GET /api/organizations` · passed 3/3 live tests, ~2153 ms

Get the list of organizations that have at least one dataset

Example:

```json
{
  "action": "web.catalog_data_api.list",
  "inputs": {}
}
```

### Fetch unique publishers based on count

`web.catalog_data_api2.list` · `GET /api/publishers` · passed 3/3 live tests, ~1120 ms

Get unique publishers by count

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page_size` | no | integer | `5` |
| `from_page` | no | integer |  |

Example:

```json
{
  "action": "web.catalog_data_api2.list",
  "inputs": {
    "page_size": 5
  }
}
```

### Endpoint for stats consumers

`web.catalog_data_api3.list` · `GET /api/stats` · passed 3/3 live tests, ~568 ms

Endpoint for stats consumers.

Example:

```json
{
  "action": "web.catalog_data_api3.list",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://catalog.data.gov.
Forms found: 14 (4 search).

## Not used

- `/api/dataset/{slug_or_id}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/location/{location_id}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/dataset/{slug_or_id}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/harvest_record/{record_id}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/harvest_record/{record_id}/raw`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/harvest_record/{record_id}/transformed`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/location/{location_id}`: needs inputs we can't fill without guessing (e.g. a record ID)

