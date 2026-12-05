# Hennepin County Library Digital Collections (Minneapolis)

Search historical photographs, yearbooks, maps and documents on Minneapolis and Hennepin County, Minnesota.

- **Category:** education
- **Website:** https://digitalcollections.hclib.org
- **API:** https://digitalcollections.hclib.org
- **robots.txt:** 75 rules apply, crawl delay 1s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the digital collections by keyword

`education.us_hennepin_county_l_archives.search` · `GET /digital/api/search/searchterm/{term}/maxRecords/{maxRecords}` · passed 3/3 live tests, ~4302 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"school"` |
| `maxRecords` | yes | integer | `5` |

Example:

```json
{
  "action": "education.us_hennepin_county_l_archives.search",
  "inputs": {
    "term": "school",
    "maxRecords": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://digitalcollections.hclib.org.

