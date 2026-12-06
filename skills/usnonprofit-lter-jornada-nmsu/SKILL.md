# Jornada Basin Long Term Ecological Research

The official website of Jornada Basin Long Term Ecological Research: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://lter.jornada.nmsu.edu
- **API:** https://lter.jornada.nmsu.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jornada Basin Long Term Ecological Research

`social.usnonprofit_lter_jor_news.search` · `GET /posts` · passed 3/3 live tests, ~1884 ms

Latest news, announcements and notices published on the official website of Jornada Basin Long Term Ecological Research, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lter_jor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jornada Basin Long Term Ecological Rese…

`social.usnonprofit_lter_jor_pages.search` · `GET /pages` · passed 3/3 live tests, ~2336 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jornada Basin Long Term Ecological Research.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lter_jor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jornada Basin Long Term Ecologic…

`social.usnonprofit_lter_jor_search.search` · `GET /search` · passed 3/3 live tests, ~1249 ms

Search all news and pages on the official website of Jornada Basin Long Term Ecological Research and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ecology"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_lter_jor_search.search",
  "inputs": {
    "search": "ecology",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://lter.jornada.nmsu.edu.

