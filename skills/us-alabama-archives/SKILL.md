# Alabama Department of Archives and History Digital Collections

Search Alabama's state archives: photographs, letters, maps and records, including rich civil-rights-era and Civil War material.

- **Category:** education
- **Website:** https://digital.archives.alabama.gov
- **API:** https://digital.archives.alabama.gov
- **robots.txt:** 81 rules apply, crawl delay 1s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the digital collections by keyword

`education.us_alabama_archives_archives.search` · `GET /digital/api/search/searchterm/{term}/maxRecords/{maxRecords}` · passed 3/3 live tests, ~607 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"montgomery bus boycott"` |
| `maxRecords` | yes | integer | `5` |

Example:

```json
{
  "action": "education.us_alabama_archives_archives.search",
  "inputs": {
    "term": "montgomery bus boycott",
    "maxRecords": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://digital.archives.alabama.gov.

