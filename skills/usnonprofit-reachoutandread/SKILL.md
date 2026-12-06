# Reach Out and Read

The official website of Reach Out and Read: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://reachoutandread.org
- **API:** https://reachoutandread.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Reach Out and Read

`social.usnonprofit_reachout_news.search` · `GET /posts` · passed 3/3 live tests, ~977 ms

Latest news, announcements and notices published on the official website of Reach Out and Read, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_reachout_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Reach Out and Read

`social.usnonprofit_reachout_pages.search` · `GET /pages` · passed 3/3 live tests, ~803 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Reach Out and Read.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_reachout_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Reach Out and Read

`social.usnonprofit_reachout_search.search` · `GET /search` · passed 3/3 live tests, ~491 ms

Search all news and pages on the official website of Reach Out and Read and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"pediatrics"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_reachout_search.search",
  "inputs": {
    "search": "pediatrics",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://reachoutandread.org.

