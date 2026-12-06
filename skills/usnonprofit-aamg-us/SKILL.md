# Association of Academic Museums and Galleries

The official website of Association of Academic Museums and Galleries: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aamg-us.org
- **API:** https://www.aamg-us.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Association of Academic Museums and Galleries

`social.usnonprofit_aamg_us_news.search` · `GET /posts` · passed 3/3 live tests, ~1040 ms

Latest news, announcements and notices published on the official website of Association of Academic Museums and Galleries, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aamg_us_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Association of Academic Museums and Gal…

`social.usnonprofit_aamg_us_pages.search` · `GET /pages` · passed 3/3 live tests, ~1028 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Association of Academic Museums and Galleries.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aamg_us_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Association of Academic Museums …

`social.usnonprofit_aamg_us_search.search` · `GET /search` · passed 3/3 live tests, ~1726 ms

Search all news and pages on the official website of Association of Academic Museums and Galleries and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"keynote"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aamg_us_search.search",
  "inputs": {
    "search": "keynote",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aamg-us.org.

