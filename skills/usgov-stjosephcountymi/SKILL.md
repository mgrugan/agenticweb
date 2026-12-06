# St. Joseph County Michigan Government

The official website of St. Joseph County Michigan Government (Centreville, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://stjosephcountymi.gov
- **API:** https://stjosephcountymi.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from St. Joseph County Michigan Government

`government.usgov_stjosephcounty_news.search` · `GET /posts` · passed 3/3 live tests, ~375 ms

Latest news, announcements and notices published on the official website of St. Joseph County Michigan Government (Centreville, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_stjosephcounty_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of St. Joseph County Michigan Government

`government.usgov_stjosephcounty_pages.search` · `GET /pages` · passed 3/3 live tests, ~357 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of St. Joseph County Michigan Government (Centreville, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_stjosephcounty_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of St. Joseph County Michigan Gover…

`government.usgov_stjosephcounty_search.search` · `GET /search` · passed 3/3 live tests, ~1263 ms

Search all news and pages on the official website of St. Joseph County Michigan Government (Centreville, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"canvass"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_stjosephcounty_search.search",
  "inputs": {
    "search": "canvass",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://stjosephcountymi.gov.
Publishes llms.txt.

