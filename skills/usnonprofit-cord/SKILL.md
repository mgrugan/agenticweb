# Center for Occupational Research and Development

The official website of Center for Occupational Research and Development: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.cord.org
- **API:** https://www.cord.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Center for Occupational Research and Devel…

`social.usnonprofit_cord_news.search` · `GET /posts` · passed 3/3 live tests, ~997 ms

Latest news, announcements and notices published on the official website of Center for Occupational Research and Development, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cord_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Center for Occupational Research and De…

`social.usnonprofit_cord_pages.search` · `GET /pages` · passed 3/3 live tests, ~1548 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Center for Occupational Research and Development.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cord_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Center for Occupational Research…

`social.usnonprofit_cord_search.search` · `GET /search` · passed 3/3 live tests, ~970 ms

Search all news and pages on the official website of Center for Occupational Research and Development and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"elementor"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cord_search.search",
  "inputs": {
    "search": "elementor",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cord.org.

