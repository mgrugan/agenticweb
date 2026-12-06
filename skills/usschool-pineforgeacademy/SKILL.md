# Pine Forge Academy

The official website of Pine Forge Academy: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.pineforgeacademy.org
- **API:** https://www.pineforgeacademy.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pine Forge Academy

`education.usschool_pineforgeac_news.search` · `GET /posts` · passed 3/3 live tests, ~1034 ms

Latest news, announcements and notices published on the official website of Pine Forge Academy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_pineforgeac_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pine Forge Academy

`education.usschool_pineforgeac_pages.search` · `GET /pages` · passed 3/3 live tests, ~1092 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pine Forge Academy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_pineforgeac_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pine Forge Academy

`education.usschool_pineforgeac_search.search` · `GET /search` · passed 3/3 live tests, ~1063 ms

Search all news and pages on the official website of Pine Forge Academy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"academy"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_pineforgeac_search.search",
  "inputs": {
    "search": "academy",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.pineforgeacademy.org.

