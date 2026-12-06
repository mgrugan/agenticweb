# Minneapolis Institute of Art Collection

Search over 90,000 artworks at the Minneapolis Institute of Art and get titles, artists, dates, materials, descriptions and image availability.

- **Category:** media
- **Website:** https://github.com/artsmia/collection-info
- **API:** https://search.artsmia.org
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search artworks by keyword

`media.us_minneapolis_insti_art.search` · `GET /{query}` · passed 3/3 live tests, ~115 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"monet"` |

Example:

```json
{
  "action": "media.us_minneapolis_insti_art.search",
  "inputs": {
    "query": "monet"
  }
}
```

### Get one artwork by id

`media.us_minneapolis_insti_art.get` · `GET /id/{id}` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `1218` |

Example:

```json
{
  "action": "media.us_minneapolis_insti_art.get",
  "inputs": {
    "id": 1218
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

