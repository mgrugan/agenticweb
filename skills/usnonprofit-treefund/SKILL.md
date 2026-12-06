# Tree Research and Education Endowment Fund

The official website of Tree Research and Education Endowment Fund: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://treefund.org
- **API:** https://treefund.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Tree Research and Education Endowment Fund

`social.usnonprofit_treefund_news.search` · `GET /posts` · passed 3/3 live tests, ~1035 ms

Latest news, announcements and notices published on the official website of Tree Research and Education Endowment Fund, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_treefund_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Tree Research and Education Endowment Fund

`social.usnonprofit_treefund_pages.search` · `GET /pages` · passed 3/3 live tests, ~1092 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Tree Research and Education Endowment Fund.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_treefund_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Tree Research and Education Endo…

`social.usnonprofit_treefund_search.search` · `GET /search` · passed 3/3 live tests, ~802 ms

Search all news and pages on the official website of Tree Research and Education Endowment Fund and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"furthering"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_treefund_search.search",
  "inputs": {
    "search": "furthering",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://treefund.org.

