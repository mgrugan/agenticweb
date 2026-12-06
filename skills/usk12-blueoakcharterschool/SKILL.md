# Blue Oak Charter District

The official website of Blue Oak Charter District (Chico, CA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://blueoakcharterschool.org
- **API:** https://blueoakcharterschool.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Blue Oak Charter District

`education.usk12_blueoakcharter_news.search` · `GET /posts` · passed 3/3 live tests, ~1223 ms

Latest news, announcements and notices published on the official website of Blue Oak Charter District (Chico, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_blueoakcharter_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Blue Oak Charter District

`education.usk12_blueoakcharter_pages.search` · `GET /pages` · passed 3/3 live tests, ~1145 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Blue Oak Charter District (Chico, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_blueoakcharter_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Blue Oak Charter District

`education.usk12_blueoakcharter_search.search` · `GET /search` · passed 3/3 live tests, ~5059 ms

Search all news and pages on the official website of Blue Oak Charter District (Chico, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"festival"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_blueoakcharter_search.search",
  "inputs": {
    "search": "festival",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://blueoakcharterschool.org.

