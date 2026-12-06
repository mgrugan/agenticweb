# The Badger Herald

The official website of The Badger Herald: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://badgerherald.com
- **API:** https://badgerherald.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Badger Herald

`media.usnews_badgerherald_news.search` · `GET /posts` · passed 3/3 live tests, ~1660 ms

Latest news, announcements and notices published on the official website of The Badger Herald, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_badgerherald_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Badger Herald

`media.usnews_badgerherald_pages.search` · `GET /pages` · passed 3/3 live tests, ~929 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Badger Herald.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_badgerherald_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Badger Herald

`media.usnews_badgerherald_search.search` · `GET /search` · passed 3/3 live tests, ~13840 ms

Search all news and pages on the official website of The Badger Herald and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"politicians"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_badgerherald_search.search",
  "inputs": {
    "search": "politicians",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://badgerherald.com.

