# Community Foundation of Greater New Britain

The official website of Community Foundation of Greater New Britain: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://cfgnb.org
- **API:** https://cfgnb.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community Foundation of Greater New Britain

`social.usnonprofit_cfgnb_news.search` · `GET /posts` · passed 3/3 live tests, ~1755 ms

Latest news, announcements and notices published on the official website of Community Foundation of Greater New Britain, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cfgnb_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community Foundation of Greater New Bri…

`social.usnonprofit_cfgnb_pages.search` · `GET /pages` · passed 3/3 live tests, ~1102 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community Foundation of Greater New Britain.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cfgnb_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Community Foundation of Greater …

`social.usnonprofit_cfgnb_search.search` · `GET /search` · passed 3/3 live tests, ~1070 ms

Search all news and pages on the official website of Community Foundation of Greater New Britain and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"scholarship"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cfgnb_search.search",
  "inputs": {
    "search": "scholarship",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cfgnb.org.

