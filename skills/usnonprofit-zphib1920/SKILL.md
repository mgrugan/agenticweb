# Zeta Phi Beta

The official website of Zeta Phi Beta: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://zphib1920.org
- **API:** https://zphib1920.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Zeta Phi Beta

`social.usnonprofit_zphib192_news.search` · `GET /posts` · passed 3/3 live tests, ~864 ms

Latest news, announcements and notices published on the official website of Zeta Phi Beta, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_zphib192_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Zeta Phi Beta

`social.usnonprofit_zphib192_pages.search` · `GET /pages` · passed 3/3 live tests, ~1153 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Zeta Phi Beta.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_zphib192_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Zeta Phi Beta

`social.usnonprofit_zphib192_search.search` · `GET /search` · passed 3/3 live tests, ~816 ms

Search all news and pages on the official website of Zeta Phi Beta and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"incorporated"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_zphib192_search.search",
  "inputs": {
    "search": "incorporated",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://zphib1920.org.

