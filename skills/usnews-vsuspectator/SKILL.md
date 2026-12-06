# The Spectator

The official website of The Spectator: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.vsuspectator.com
- **API:** https://www.vsuspectator.com/wp-json/wp/v2
- **robots.txt:** 19 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Spectator

`media.usnews_vsuspectator_news.search` · `GET /posts` · passed 3/3 live tests, ~433 ms

Latest news, announcements and notices published on the official website of The Spectator, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_vsuspectator_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Spectator

`media.usnews_vsuspectator_pages.search` · `GET /pages` · passed 3/3 live tests, ~364 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Spectator.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_vsuspectator_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Spectator

`media.usnews_vsuspectator_search.search` · `GET /search` · passed 3/3 live tests, ~1035 ms

Search all news and pages on the official website of The Spectator and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"valdosta"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_vsuspectator_search.search",
  "inputs": {
    "search": "valdosta",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.vsuspectator.com.

