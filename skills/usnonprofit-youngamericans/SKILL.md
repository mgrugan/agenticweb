# The Young Americans

The official website of The Young Americans: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.youngamericans.org
- **API:** https://www.youngamericans.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Young Americans

`social.usnonprofit_youngame_news.search` · `GET /posts` · passed 3/3 live tests, ~2478 ms

Latest news, announcements and notices published on the official website of The Young Americans, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_youngame_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Young Americans

`social.usnonprofit_youngame_pages.search` · `GET /pages` · passed 3/3 live tests, ~3908 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Young Americans.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_youngame_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Young Americans

`social.usnonprofit_youngame_search.search` · `GET /search` · passed 3/3 live tests, ~3861 ms

Search all news and pages on the official website of The Young Americans and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"concerts"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_youngame_search.search",
  "inputs": {
    "search": "concerts",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.youngamericans.org.

