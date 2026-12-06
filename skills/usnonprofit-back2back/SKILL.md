# Back2Back Ministries

The official website of Back2Back Ministries: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://back2back.org
- **API:** https://back2back.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Back2Back Ministries

`social.usnonprofit_back2bac_news.search` · `GET /posts` · passed 3/3 live tests, ~3201 ms

Latest news, announcements and notices published on the official website of Back2Back Ministries, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_back2bac_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Back2Back Ministries

`social.usnonprofit_back2bac_pages.search` · `GET /pages` · passed 3/3 live tests, ~1666 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Back2Back Ministries.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_back2bac_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Back2Back Ministries

`social.usnonprofit_back2bac_search.search` · `GET /search` · passed 3/3 live tests, ~3929 ms

Search all news and pages on the official website of Back2Back Ministries and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"donation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_back2bac_search.search",
  "inputs": {
    "search": "donation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://back2back.org.
Publishes llms.txt.

