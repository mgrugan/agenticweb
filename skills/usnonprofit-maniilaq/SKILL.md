# Maniilaq Association

The official website of Maniilaq Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.maniilaq.org
- **API:** https://www.maniilaq.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Maniilaq Association

`social.usnonprofit_maniilaq_news.search` · `GET /posts` · passed 3/3 live tests, ~3802 ms

Latest news, announcements and notices published on the official website of Maniilaq Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_maniilaq_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Maniilaq Association

`social.usnonprofit_maniilaq_pages.search` · `GET /pages` · passed 3/3 live tests, ~5530 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Maniilaq Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_maniilaq_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Maniilaq Association

`social.usnonprofit_maniilaq_search.search` · `GET /search` · passed 3/3 live tests, ~4154 ms

Search all news and pages on the official website of Maniilaq Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"connecting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_maniilaq_search.search",
  "inputs": {
    "search": "connecting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.maniilaq.org.

