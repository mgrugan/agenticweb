# Global Fund for Women

The official website of Global Fund for Women: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.globalfundforwomen.org
- **API:** https://www.globalfundforwomen.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Global Fund for Women

`social.usnonprofit_globalfu_news.search` · `GET /posts` · passed 3/3 live tests, ~832 ms

Latest news, announcements and notices published on the official website of Global Fund for Women, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_globalfu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Global Fund for Women

`social.usnonprofit_globalfu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1275 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Global Fund for Women.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_globalfu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Global Fund for Women

`social.usnonprofit_globalfu_search.search` · `GET /search` · passed 3/3 live tests, ~860 ms

Search all news and pages on the official website of Global Fund for Women and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"honoring"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_globalfu_search.search",
  "inputs": {
    "search": "honoring",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.globalfundforwomen.org.

