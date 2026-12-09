# University of South Carolina Digital Collections

Search the University of South Carolina's digitised photographs, maps, manuscripts and newspapers on South Carolina and the American South.

- **Category:** education
- **Website:** https://digital.tcl.sc.edu
- **API:** https://digital.tcl.sc.edu
- **robots.txt:** 348 rules apply, crawl delay 1s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the digital collections by keyword

`education.us_south_carolina_di_archives.search` · `GET /digital/api/search/searchterm/{term}/maxRecords/{maxRecords}` · passed 3/3 live tests, ~1041 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"reconstruction"` |
| `maxRecords` | yes | integer | `5` |

Example:

```json
{
  "action": "education.us_south_carolina_di_archives.search",
  "inputs": {
    "term": "reconstruction",
    "maxRecords": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://digital.tcl.sc.edu.

