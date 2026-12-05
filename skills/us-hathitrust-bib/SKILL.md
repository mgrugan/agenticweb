# HathiTrust Bibliographic

Check whether a book is in the HathiTrust Digital Library (a US research-library partnership) by ISBN, OCLC number or LCCN, and see whether the full text is freely viewable.

- **Category:** education
- **Website:** https://www.hathitrust.org/member-libraries/resources-for-librarians/data-resources/bibliographic-api/
- **API:** https://catalog.hathitrust.org
- **robots.txt:** 3 rules apply, crawl delay 2s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a book and its digitised copies by identifier

`education.us_hathitrust_bib_books.get` · `GET /api/volumes/brief/{idType}/{idFile}` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `idType` | yes | string | `"oclc"` |
| `idFile` | yes | string | `"424023.json"` |

Example:

```json
{
  "action": "education.us_hathitrust_bib_books.get",
  "inputs": {
    "idType": "oclc",
    "idFile": "424023.json"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.hathitrust.org.

