# Pahrump Valley Times

The official website of Pahrump Valley Times: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://pvtimes.com
- **API:** https://pvtimes.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pahrump Valley Times

`media.usnews_pvtimes_news.search` · `GET /posts` · passed 3/3 live tests, ~102 ms

Latest news, announcements and notices published on the official website of Pahrump Valley Times, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_pvtimes_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pahrump Valley Times

`media.usnews_pvtimes_pages.search` · `GET /pages` · passed 3/3 live tests, ~90 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pahrump Valley Times.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_pvtimes_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pahrump Valley Times

`media.usnews_pvtimes_search.search` · `GET /search` · passed 3/3 live tests, ~129 ms

Search all news and pages on the official website of Pahrump Valley Times and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sentenced"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_pvtimes_search.search",
  "inputs": {
    "search": "sentenced",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://pvtimes.com.

