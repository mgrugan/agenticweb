# San José Spotlight

The official website of San José Spotlight: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://sanjosespotlight.com
- **API:** https://sanjosespotlight.com/wp-json/wp/v2
- **robots.txt:** 19 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from San José Spotlight

`media.usnews_sanjosespotli_news.search` · `GET /posts` · passed 3/3 live tests, ~139 ms

Latest news, announcements and notices published on the official website of San José Spotlight, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_sanjosespotli_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of San José Spotlight

`media.usnews_sanjosespotli_pages.search` · `GET /pages` · passed 3/3 live tests, ~171 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of San José Spotlight.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_sanjosespotli_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of San José Spotlight

`media.usnews_sanjosespotli_search.search` · `GET /search` · passed 3/3 live tests, ~651 ms

Search all news and pages on the official website of San José Spotlight and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"strongest"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_sanjosespotli_search.search",
  "inputs": {
    "search": "strongest",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://sanjosespotlight.com.

