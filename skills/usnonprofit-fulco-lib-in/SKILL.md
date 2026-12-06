# Fulton County Public Library

The official website of Fulton County Public Library: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.fulco.lib.in.us
- **API:** https://www.fulco.lib.in.us/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fulton County Public Library

`social.usnonprofit_fulco_li_news.search` · `GET /posts` · passed 3/3 live tests, ~606 ms

Latest news, announcements and notices published on the official website of Fulton County Public Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fulco_li_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fulton County Public Library

`social.usnonprofit_fulco_li_pages.search` · `GET /pages` · passed 3/3 live tests, ~796 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fulton County Public Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fulco_li_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fulton County Public Library

`social.usnonprofit_fulco_li_search.search` · `GET /search` · passed 3/3 live tests, ~541 ms

Search all news and pages on the official website of Fulton County Public Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"library"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_fulco_li_search.search",
  "inputs": {
    "search": "library",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fulco.lib.in.us.

