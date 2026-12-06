# Illinois Family Institute

The official website of Illinois Family Institute: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://illinoisfamily.org
- **API:** https://illinoisfamily.org/wp-json/wp/v2
- **robots.txt:** 11 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Illinois Family Institute

`business.usorg_illinoisfamily_news.search` · `GET /posts` · passed 3/3 live tests, ~1950 ms

Latest news, announcements and notices published on the official website of Illinois Family Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_illinoisfamily_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Illinois Family Institute

`business.usorg_illinoisfamily_pages.search` · `GET /pages` · passed 3/3 live tests, ~2686 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Illinois Family Institute.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_illinoisfamily_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Illinois Family Institute

`business.usorg_illinoisfamily_search.search` · `GET /search` · passed 3/3 live tests, ~1964 ms

Search all news and pages on the official website of Illinois Family Institute and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"illinois"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_illinoisfamily_search.search",
  "inputs": {
    "search": "illinois",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://illinoisfamily.org.

