# UCLA Library Digital Collections

Search UCLA Library's digitised photographs, manuscripts, maps and posters, including the Los Angeles Times photographic archive.

- **Category:** education
- **Website:** https://digital.library.ucla.edu
- **API:** https://digital.library.ucla.edu
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the catalogue by keyword

`education.us_ucla_digital_libr_library.search` · `GET /catalog.json` · passed 3/3 live tests, ~1063 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"school"` |
| `per_page` | no | integer | `3` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "education.us_ucla_digital_libr_library.search",
  "inputs": {
    "q": "school",
    "per_page": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://digital.library.ucla.edu.
Forms found: 4 (3 search).
OpenSearch: https://digital.library.ucla.edu/catalog/opensearch.xml

