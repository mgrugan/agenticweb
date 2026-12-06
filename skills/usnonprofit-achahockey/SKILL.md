# American Collegiate Hockey Association

The official website of American Collegiate Hockey Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.achahockey.org
- **API:** https://www.achahockey.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Collegiate Hockey Association

`social.usnonprofit_achahock_news.search` · `GET /posts` · passed 3/3 live tests, ~1083 ms

Latest news, announcements and notices published on the official website of American Collegiate Hockey Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_achahock_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Collegiate Hockey Association

`social.usnonprofit_achahock_pages.search` · `GET /pages` · passed 3/3 live tests, ~1154 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Collegiate Hockey Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_achahock_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Collegiate Hockey Assoc…

`social.usnonprofit_achahock_search.search` · `GET /search` · passed 3/3 live tests, ~1505 ms

Search all news and pages on the official website of American Collegiate Hockey Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"breaking"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_achahock_search.search",
  "inputs": {
    "search": "breaking",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.achahockey.org.

