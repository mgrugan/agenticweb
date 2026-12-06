# World Association for Disaster and Emergency Medicine

The official website of World Association for Disaster and Emergency Medicine: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://wadem.org
- **API:** https://wadem.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from World Association for Disaster and Emergen…

`social.usnonprofit_wadem_news.search` · `GET /posts` · passed 3/3 live tests, ~5310 ms

Latest news, announcements and notices published on the official website of World Association for Disaster and Emergency Medicine, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wadem_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of World Association for Disaster and Emer…

`social.usnonprofit_wadem_pages.search` · `GET /pages` · passed 3/3 live tests, ~2802 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of World Association for Disaster and Emergency Medicine.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wadem_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of World Association for Disaster a…

`social.usnonprofit_wadem_search.search` · `GET /search` · passed 3/3 live tests, ~2805 ms

Search all news and pages on the official website of World Association for Disaster and Emergency Medicine and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"societal"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_wadem_search.search",
  "inputs": {
    "search": "societal",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://wadem.org.

