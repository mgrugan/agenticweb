# St. Teresa's Academy

The official website of St. Teresa's Academy: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://stteresasacademy.org
- **API:** https://stteresasacademy.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 120s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from St. Teresa's Academy

`education.usschool_stteresasac_news.search` · `GET /posts` · passed 3/3 live tests, ~1247 ms

Latest news, announcements and notices published on the official website of St. Teresa's Academy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_stteresasac_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of St. Teresa's Academy

`education.usschool_stteresasac_pages.search` · `GET /pages` · passed 3/3 live tests, ~1472 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of St. Teresa's Academy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_stteresasac_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of St. Teresa's Academy

`education.usschool_stteresasac_search.search` · `GET /search` · passed 3/3 live tests, ~1184 ms

Search all news and pages on the official website of St. Teresa's Academy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"zombie"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_stteresasac_search.search",
  "inputs": {
    "search": "zombie",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://stteresasacademy.org.

