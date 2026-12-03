# NSIDC Web Service Documentation Index

This API allows programmers to build National Snow and Ice Data Center data and metadata services into their applications.

- **Category:** data
- **Website:** https://nsidc.org
- **API:** https://nsidc.org/api/dataset/2
- **robots.txt:** 62 rules apply, crawl delay 5s
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Suggest search terms based on a partial query

`data.nsidc_swaggerdocs.search` · `GET /suggest` · passed 3/3 live tests, ~435 ms

In NSIDC Search and the Arctic Data Explorer, this endpoint is queried whenever the user types into the search terms box, and the returned suggestions are displayed in a dropdown beneath the search terms box. The q parameter and returned JSON follow the specifications of the OpenSearch Suggestions 1.0 extension.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"music"` |
| `source` | yes | string (NSIDC, ADE) | `"NSIDC"` |

Example:

```json
{
  "action": "data.nsidc_swaggerdocs.search",
  "inputs": {
    "q": "music",
    "source": "NSIDC"
  }
}
```

## Site map

Crawled 3 page(s) on https://nsidc.org.
Forms found: 1 (0 search).

## Not used

- `/Facets`: failed live test: HTTP 404
- `/OpenSearch`: failed live test: HTTP 404
- `/OpenSearchDescription`: failed live test: HTTP 404

