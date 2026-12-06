# Schuylkill Center for Environmental Education

The official website of Schuylkill Center for Environmental Education: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.schuylkillcenter.org
- **API:** https://www.schuylkillcenter.org/wp-json/wp/v2
- **robots.txt:** 10 rules apply, crawl delay 5s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Schuylkill Center for Environmental Education

`business.usorg_schuylkillcent_news.search` · `GET /posts` · passed 3/3 live tests, ~1364 ms

Latest news, announcements and notices published on the official website of Schuylkill Center for Environmental Education, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_schuylkillcent_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Schuylkill Center for Environmental Edu…

`business.usorg_schuylkillcent_pages.search` · `GET /pages` · passed 3/3 live tests, ~1656 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Schuylkill Center for Environmental Education.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_schuylkillcent_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Schuylkill Center for Environmen…

`business.usorg_schuylkillcent_search.search` · `GET /search` · passed 3/3 live tests, ~3528 ms

Search all news and pages on the official website of Schuylkill Center for Environmental Education and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"schuylkill"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_schuylkillcent_search.search",
  "inputs": {
    "search": "schuylkill",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.schuylkillcenter.org.

