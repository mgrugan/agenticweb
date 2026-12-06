# Albert Einstein Academies District

The official website of Albert Einstein Academies District (San Diego, CA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.aeacs.org
- **API:** https://www.aeacs.org/wp-json/wp/v2
- **robots.txt:** 18 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Albert Einstein Academies District

`education.usk12_aeacs_news.search` · `GET /posts` · passed 3/3 live tests, ~6103 ms

Latest news, announcements and notices published on the official website of Albert Einstein Academies District (San Diego, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_aeacs_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Albert Einstein Academies District

`education.usk12_aeacs_pages.search` · `GET /pages` · passed 3/3 live tests, ~2928 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Albert Einstein Academies District (San Diego, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_aeacs_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Albert Einstein Academies District

`education.usk12_aeacs_search.search` · `GET /search` · passed 3/3 live tests, ~3194 ms

Search all news and pages on the official website of Albert Einstein Academies District (San Diego, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"basketball"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_aeacs_search.search",
  "inputs": {
    "search": "basketball",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aeacs.org.

