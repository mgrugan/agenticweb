# University of Washington Digital Collections

Search the University of Washington Libraries' digitised photographs, maps and documents on the Pacific Northwest, Alaska and beyond.

- **Category:** education
- **Website:** https://digitalcollections.lib.washington.edu
- **API:** https://digitalcollections.lib.washington.edu
- **robots.txt:** 181 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the digital collections by keyword

`education.us_uw_digital_collec_archives.search` · `GET /digital/api/search/searchterm/{term}/maxRecords/{maxRecords}` · passed 3/3 live tests, ~2107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"seattle"` |
| `maxRecords` | yes | integer | `5` |

Example:

```json
{
  "action": "education.us_uw_digital_collec_archives.search",
  "inputs": {
    "term": "seattle",
    "maxRecords": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://digitalcollections.lib.washington.edu.

