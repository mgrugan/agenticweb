# American Association for State and Local History

The official website of American Association for State and Local History: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aaslh.org
- **API:** https://www.aaslh.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Association for State and Local H…

`social.usnonprofit_aaslh_news.search` · `GET /posts` · passed 3/3 live tests, ~940 ms

Latest news, announcements and notices published on the official website of American Association for State and Local History, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aaslh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Association for State and Loca…

`social.usnonprofit_aaslh_pages.search` · `GET /pages` · passed 3/3 live tests, ~1035 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Association for State and Local History.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aaslh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Association for State a…

`social.usnonprofit_aaslh_search.search` · `GET /search` · passed 3/3 live tests, ~1060 ms

Search all news and pages on the official website of American Association for State and Local History and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"professionals"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aaslh_search.search",
  "inputs": {
    "search": "professionals",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aaslh.org.

