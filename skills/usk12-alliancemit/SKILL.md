# Alliance Marine - Innovation and Tech 6-12 Complex DIST

The official website of Alliance Marine - Innovation and Tech 6-12 Complex DIST (Sun Valley, CA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.alliancemit.org
- **API:** https://www.alliancemit.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alliance Marine - Innovation and Tech 6-12…

`education.usk12_alliancemit_news.search` · `GET /posts` · passed 3/3 live tests, ~2376 ms

Latest news, announcements and notices published on the official website of Alliance Marine - Innovation and Tech 6-12 Complex DIST (Sun Valley, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_alliancemit_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alliance Marine - Innovation and Tech 6…

`education.usk12_alliancemit_pages.search` · `GET /pages` · passed 3/3 live tests, ~5296 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alliance Marine - Innovation and Tech 6-12 Complex DIST (Sun Valley, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_alliancemit_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Alliance Marine - Innovation and…

`education.usk12_alliancemit_search.search` · `GET /search` · passed 3/3 live tests, ~2115 ms

Search all news and pages on the official website of Alliance Marine - Innovation and Tech 6-12 Complex DIST (Sun Valley, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"animal"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_alliancemit_search.search",
  "inputs": {
    "search": "animal",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.alliancemit.org.

