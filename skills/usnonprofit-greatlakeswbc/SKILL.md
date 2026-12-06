# Great Lakes Women's Business Council

The official website of Great Lakes Women's Business Council: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.greatlakeswbc.org
- **API:** https://www.greatlakeswbc.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Great Lakes Women's Business Council

`social.usnonprofit_greatlak_news.search` · `GET /posts` · passed 3/3 live tests, ~1157 ms

Latest news, announcements and notices published on the official website of Great Lakes Women's Business Council, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_greatlak_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Great Lakes Women's Business Council

`social.usnonprofit_greatlak_pages.search` · `GET /pages` · passed 3/3 live tests, ~1710 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Great Lakes Women's Business Council.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_greatlak_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Great Lakes Women's Business Cou…

`social.usnonprofit_greatlak_search.search` · `GET /search` · passed 3/3 live tests, ~1030 ms

Search all news and pages on the official website of Great Lakes Women's Business Council and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"announces"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_greatlak_search.search",
  "inputs": {
    "search": "announces",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.greatlakeswbc.org.

