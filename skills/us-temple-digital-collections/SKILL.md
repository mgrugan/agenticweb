# Temple University Libraries Digital Collections (Philadelphia)

Search Temple University's digitised photographs, newspapers and archives on Philadelphia history, including the Blockson Afro-American Collection.

- **Category:** education
- **Website:** https://digital.library.temple.edu
- **API:** https://digital.library.temple.edu
- **robots.txt:** 66 rules apply, crawl delay 1s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the digital collections by keyword

`education.us_temple_digital_co_archives.search` · `GET /digital/api/search/searchterm/{term}/maxRecords/{maxRecords}` · passed 3/3 live tests, ~1435 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"school"` |
| `maxRecords` | yes | integer | `5` |

Example:

```json
{
  "action": "education.us_temple_digital_co_archives.search",
  "inputs": {
    "term": "school",
    "maxRecords": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://digital.library.temple.edu.

