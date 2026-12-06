# King of Prussia Historical Society

The official website of King of Prussia Historical Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.kophistory.org
- **API:** https://www.kophistory.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from King of Prussia Historical Society

`social.usnonprofit_kophisto_news.search` · `GET /posts` · passed 3/3 live tests, ~976 ms

Latest news, announcements and notices published on the official website of King of Prussia Historical Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_kophisto_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of King of Prussia Historical Society

`social.usnonprofit_kophisto_pages.search` · `GET /pages` · passed 3/3 live tests, ~1070 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of King of Prussia Historical Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_kophisto_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of King of Prussia Historical Society

`social.usnonprofit_kophisto_search.search` · `GET /search` · passed 3/3 live tests, ~807 ms

Search all news and pages on the official website of King of Prussia Historical Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"journey"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_kophisto_search.search",
  "inputs": {
    "search": "journey",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.kophistory.org.

