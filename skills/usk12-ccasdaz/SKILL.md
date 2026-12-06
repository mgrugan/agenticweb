# Coconino County Accommodation School District (10386)

The official website of Coconino County Accommodation School District (10386) (Flagstaff, AZ): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.ccasdaz.org
- **API:** https://www.ccasdaz.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search everything on the official website of Coconino County Accommodation Sc…

`education.usk12_ccasdaz_search.search` · `GET /search` · passed 3/3 live tests, ~3384 ms

Search all news and pages on the official website of Coconino County Accommodation School District (10386) (Flagstaff, AZ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"postings"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_ccasdaz_search.search",
  "inputs": {
    "search": "postings",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ccasdaz.org.

## Not used

- `/posts`: failed live test: HTTP 403
- `/pages`: failed live test: HTTP 403

