# Urgent Action Fund for Women's Human Rights

The official website of Urgent Action Fund for Women's Human Rights: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.urgentactionfund.org
- **API:** https://www.urgentactionfund.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Urgent Action Fund for Women's Human Rights

`social.usnonprofit_urgentac_news.search` · `GET /posts` · passed 3/3 live tests, ~1210 ms

Latest news, announcements and notices published on the official website of Urgent Action Fund for Women's Human Rights, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_urgentac_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Urgent Action Fund for Women's Human Ri…

`social.usnonprofit_urgentac_pages.search` · `GET /pages` · passed 3/3 live tests, ~1126 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Urgent Action Fund for Women's Human Rights.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_urgentac_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Urgent Action Fund for Women's H…

`social.usnonprofit_urgentac_search.search` · `GET /search` · passed 3/3 live tests, ~1104 ms

Search all news and pages on the official website of Urgent Action Fund for Women's Human Rights and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"solidarity"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_urgentac_search.search",
  "inputs": {
    "search": "solidarity",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.urgentactionfund.org.

