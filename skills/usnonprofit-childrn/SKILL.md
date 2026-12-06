# Children's Restoration Network

The official website of Children's Restoration Network: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.childrn.org
- **API:** https://www.childrn.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Children's Restoration Network

`social.usnonprofit_childrn_news.search` · `GET /posts` · passed 3/3 live tests, ~1049 ms

Latest news, announcements and notices published on the official website of Children's Restoration Network, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_childrn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Children's Restoration Network

`social.usnonprofit_childrn_pages.search` · `GET /pages` · passed 3/3 live tests, ~1102 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Children's Restoration Network.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_childrn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Children's Restoration Network

`social.usnonprofit_childrn_search.search` · `GET /search` · passed 3/3 live tests, ~877 ms

Search all news and pages on the official website of Children's Restoration Network and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ipsam"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_childrn_search.search",
  "inputs": {
    "search": "ipsam",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.childrn.org.

