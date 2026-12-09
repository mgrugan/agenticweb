# Brown Digital Repository

Search Brown University Library's digital repository of historical prints, manuscripts, photographs, theses and Lincoln-related collections.

- **Category:** education
- **Website:** https://repository.library.brown.edu/studio/api-docs/
- **API:** https://repository.library.brown.edu
- **robots.txt:** 7 rules apply, crawl delay 30s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the repository by keyword

`education.us_brown_digital_rep_archives.search` · `GET /api/search/` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"lincoln"` |
| `rows` | no | integer | `5` |
| `start` | no | integer |  |

Example:

```json
{
  "action": "education.us_brown_digital_rep_archives.search",
  "inputs": {
    "q": "lincoln",
    "rows": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://repository.library.brown.edu.

