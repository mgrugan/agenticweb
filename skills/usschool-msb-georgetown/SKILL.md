# McDonough School of Business

The official website of McDonough School of Business: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://msb.georgetown.edu
- **API:** https://msb.georgetown.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from McDonough School of Business

`education.usschool_msb_georget_news.search` · `GET /posts` · passed 3/3 live tests, ~1066 ms

Latest news, announcements and notices published on the official website of McDonough School of Business, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_msb_georget_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of McDonough School of Business

`education.usschool_msb_georget_pages.search` · `GET /pages` · passed 3/3 live tests, ~1056 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of McDonough School of Business.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_msb_georget_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of McDonough School of Business

`education.usschool_msb_georget_search.search` · `GET /search` · passed 3/3 live tests, ~1059 ms

Search all news and pages on the official website of McDonough School of Business and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"prudential"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_msb_georget_search.search",
  "inputs": {
    "search": "prudential",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://msb.georgetown.edu.

