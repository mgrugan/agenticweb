# National Military Family Association

The official website of National Military Family Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.militaryfamily.org
- **API:** https://www.militaryfamily.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Military Family Association

`social.usnonprofit_military_news.search` · `GET /posts` · passed 3/3 live tests, ~1808 ms

Latest news, announcements and notices published on the official website of National Military Family Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_military_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Military Family Association

`social.usnonprofit_military_pages.search` · `GET /pages` · passed 3/3 live tests, ~1031 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Military Family Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_military_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Military Family Associa…

`social.usnonprofit_military_search.search` · `GET /search` · passed 3/3 live tests, ~1068 ms

Search all news and pages on the official website of National Military Family Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"scholarship"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_military_search.search",
  "inputs": {
    "search": "scholarship",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.militaryfamily.org.

