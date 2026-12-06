# National Archery in the Schools Program

The official website of National Archery in the Schools Program: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.naspschools.org
- **API:** https://www.naspschools.org/wp-json/wp/v2
- **robots.txt:** 14 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Archery in the Schools Program

`social.usnonprofit_naspscho_news.search` · `GET /posts` · passed 3/3 live tests, ~1341 ms

Latest news, announcements and notices published on the official website of National Archery in the Schools Program, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_naspscho_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Archery in the Schools Program

`social.usnonprofit_naspscho_pages.search` · `GET /pages` · passed 3/3 live tests, ~1042 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Archery in the Schools Program.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_naspscho_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Archery in the Schools …

`social.usnonprofit_naspscho_search.search` · `GET /search` · passed 3/3 live tests, ~842 ms

Search all news and pages on the official website of National Archery in the Schools Program and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"children"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_naspscho_search.search",
  "inputs": {
    "search": "children",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.naspschools.org.

