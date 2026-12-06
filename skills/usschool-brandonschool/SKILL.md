# Brandon School and Residential Treatment Center

The official website of Brandon School and Residential Treatment Center: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.brandonschool.org
- **API:** https://www.brandonschool.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Brandon School and Residential Treatment C…

`education.usschool_brandonscho_news.search` · `GET /posts` · passed 3/3 live tests, ~968 ms

Latest news, announcements and notices published on the official website of Brandon School and Residential Treatment Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_brandonscho_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Brandon School and Residential Treatmen…

`education.usschool_brandonscho_pages.search` · `GET /pages` · passed 3/3 live tests, ~1048 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Brandon School and Residential Treatment Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_brandonscho_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Brandon School and Residential T…

`education.usschool_brandonscho_search.search` · `GET /search` · passed 3/3 live tests, ~1164 ms

Search all news and pages on the official website of Brandon School and Residential Treatment Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"announced"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_brandonscho_search.search",
  "inputs": {
    "search": "announced",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.brandonschool.org.

