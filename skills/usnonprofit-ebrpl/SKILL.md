# East Baton Rouge Parish Library

The official website of East Baton Rouge Parish Library: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ebrpl.com
- **API:** https://www.ebrpl.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from East Baton Rouge Parish Library

`social.usnonprofit_ebrpl_news.search` · `GET /posts` · passed 3/3 live tests, ~1464 ms

Latest news, announcements and notices published on the official website of East Baton Rouge Parish Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ebrpl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of East Baton Rouge Parish Library

`social.usnonprofit_ebrpl_pages.search` · `GET /pages` · passed 3/3 live tests, ~719 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of East Baton Rouge Parish Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ebrpl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of East Baton Rouge Parish Library

`social.usnonprofit_ebrpl_search.search` · `GET /search` · passed 3/3 live tests, ~801 ms

Search all news and pages on the official website of East Baton Rouge Parish Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"discoveries"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ebrpl_search.search",
  "inputs": {
    "search": "discoveries",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ebrpl.com.

