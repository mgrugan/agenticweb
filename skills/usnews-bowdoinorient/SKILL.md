# The Bowdoin Orient

The official website of The Bowdoin Orient: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://bowdoinorient.com
- **API:** https://bowdoinorient.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Bowdoin Orient

`media.usnews_bowdoinorient_news.search` · `GET /posts` · passed 3/3 live tests, ~143 ms

Latest news, announcements and notices published on the official website of The Bowdoin Orient, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_bowdoinorient_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Bowdoin Orient

`media.usnews_bowdoinorient_pages.search` · `GET /pages` · passed 3/3 live tests, ~434 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Bowdoin Orient.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_bowdoinorient_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Bowdoin Orient

`media.usnews_bowdoinorient_search.search` · `GET /search` · passed 3/3 live tests, ~1271 ms

Search all news and pages on the official website of The Bowdoin Orient and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"commemorated"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_bowdoinorient_search.search",
  "inputs": {
    "search": "commemorated",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bowdoinorient.com.

