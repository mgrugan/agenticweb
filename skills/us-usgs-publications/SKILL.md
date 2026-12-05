# USGS Publications Warehouse

Search US Geological Survey reports on minerals, water, energy resources and hazards.

- **Category:** science
- **Website:** https://pubs.usgs.gov/documentation/web_service_documentation
- **API:** https://pubs.usgs.gov
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one publication by id

`science.us_usgs_publications_research.get` · `GET /pubs-services/publication/{publicationId}` · passed 3/3 live tests, ~210 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `publicationId` | yes | string | `"70283719"` |

Example:

```json
{
  "action": "science.us_usgs_publications_research.get",
  "inputs": {
    "publicationId": "70283719"
  }
}
```

### Search USGS publications

`science.us_usgs_publications_research.search` · `GET /pubs-services/publication/` · passed 3/3 live tests, ~536 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"lithium"` |
| `page_size` | yes | integer | `3` |
| `page_number` | no | integer |  |

Example:

```json
{
  "action": "science.us_usgs_publications_research.search",
  "inputs": {
    "q": "lithium",
    "page_size": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://pubs.usgs.gov.
Forms found: 5 (4 search).
OpenSearch: https://pubs.usgs.gov/opensearch.xml

