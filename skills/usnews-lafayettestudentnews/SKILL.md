# The Lafayette

The official website of The Lafayette: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.lafayettestudentnews.com
- **API:** https://www.lafayettestudentnews.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Lafayette

`media.usnews_lafayettestud_news.search` · `GET /posts` · passed 3/3 live tests, ~190 ms

Latest news, announcements and notices published on the official website of The Lafayette, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_lafayettestud_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Lafayette

`media.usnews_lafayettestud_pages.search` · `GET /pages` · passed 3/3 live tests, ~195 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Lafayette.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_lafayettestud_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Lafayette

`media.usnews_lafayettestud_search.search` · `GET /search` · passed 3/3 live tests, ~1678 ms

Search all news and pages on the official website of The Lafayette and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"bicentennial"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_lafayettestud_search.search",
  "inputs": {
    "search": "bicentennial",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.lafayettestudentnews.com.

