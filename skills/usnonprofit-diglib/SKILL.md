# Digital Library Federation

The official website of Digital Library Federation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.diglib.org
- **API:** https://www.diglib.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Digital Library Federation

`social.usnonprofit_diglib_news.search` · `GET /posts` · passed 3/3 live tests, ~1640 ms

Latest news, announcements and notices published on the official website of Digital Library Federation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_diglib_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Digital Library Federation

`social.usnonprofit_diglib_pages.search` · `GET /pages` · passed 3/3 live tests, ~1067 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Digital Library Federation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_diglib_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Digital Library Federation

`social.usnonprofit_diglib_search.search` · `GET /search` · passed 3/3 live tests, ~1651 ms

Search all news and pages on the official website of Digital Library Federation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"reflection"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_diglib_search.search",
  "inputs": {
    "search": "reflection",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.diglib.org.

