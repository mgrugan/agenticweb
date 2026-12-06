# Jewish Family Service of Metrowest New Jersey

The official website of Jewish Family Service of Metrowest New Jersey: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.jfsmetrowest.org
- **API:** https://www.jfsmetrowest.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jewish Family Service of Metrowest New Jersey

`social.usnonprofit_jfsmetro_news.search` · `GET /posts` · passed 3/3 live tests, ~2754 ms

Latest news, announcements and notices published on the official website of Jewish Family Service of Metrowest New Jersey, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jfsmetro_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jewish Family Service of Metrowest New …

`social.usnonprofit_jfsmetro_pages.search` · `GET /pages` · passed 3/3 live tests, ~3190 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jewish Family Service of Metrowest New Jersey.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jfsmetro_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jewish Family Service of Metrowe…

`social.usnonprofit_jfsmetro_search.search` · `GET /search` · passed 3/3 live tests, ~8033 ms

Search all news and pages on the official website of Jewish Family Service of Metrowest New Jersey and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"chanukah"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_jfsmetro_search.search",
  "inputs": {
    "search": "chanukah",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.jfsmetrowest.org.

