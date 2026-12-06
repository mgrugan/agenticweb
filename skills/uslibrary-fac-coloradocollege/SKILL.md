# Colorado Springs Fine Arts Center

The official website of Colorado Springs Fine Arts Center: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://fac.coloradocollege.edu
- **API:** https://fac.coloradocollege.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Colorado Springs Fine Arts Center

`education.uslibrary_fac_colora_news.search` · `GET /posts` · passed 3/3 live tests, ~1236 ms

Latest news, announcements and notices published on the official website of Colorado Springs Fine Arts Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_fac_colora_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Colorado Springs Fine Arts Center

`education.uslibrary_fac_colora_pages.search` · `GET /pages` · passed 3/3 live tests, ~1325 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Colorado Springs Fine Arts Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_fac_colora_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Colorado Springs Fine Arts Center

`education.uslibrary_fac_colora_search.search` · `GET /search` · passed 3/3 live tests, ~1341 ms

Search all news and pages on the official website of Colorado Springs Fine Arts Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"community"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_fac_colora_search.search",
  "inputs": {
    "search": "community",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fac.coloradocollege.edu.

