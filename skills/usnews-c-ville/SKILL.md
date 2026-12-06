# C-VILLE Weekly

The official website of C-VILLE Weekly: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://c-ville.com
- **API:** https://c-ville.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from C-VILLE Weekly

`media.usnews_c_ville_news.search` · `GET /posts` · passed 3/3 live tests, ~76 ms

Latest news, announcements and notices published on the official website of C-VILLE Weekly, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_c_ville_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of C-VILLE Weekly

`media.usnews_c_ville_pages.search` · `GET /pages` · passed 3/3 live tests, ~658 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of C-VILLE Weekly.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_c_ville_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of C-VILLE Weekly

`media.usnews_c_ville_search.search` · `GET /search` · passed 3/3 live tests, ~1222 ms

Search all news and pages on the official website of C-VILLE Weekly and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"construction"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_c_ville_search.search",
  "inputs": {
    "search": "construction",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://c-ville.com.

