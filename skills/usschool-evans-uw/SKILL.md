# University of Washington Evans School of Public Policy and Governance

The official website of University of Washington Evans School of Public Policy and Governance: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://evans.uw.edu
- **API:** https://evans.uw.edu/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from University of Washington Evans School of P…

`education.usschool_evans_uw_news.search` · `GET /posts` · passed 3/3 live tests, ~1064 ms

Latest news, announcements and notices published on the official website of University of Washington Evans School of Public Policy and Governance, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_evans_uw_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of University of Washington Evans School o…

`education.usschool_evans_uw_pages.search` · `GET /pages` · passed 3/3 live tests, ~1170 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of University of Washington Evans School of Public Policy and Governance.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_evans_uw_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of University of Washington Evans S…

`education.usschool_evans_uw_search.search` · `GET /search` · passed 3/3 live tests, ~1146 ms

Search all news and pages on the official website of University of Washington Evans School of Public Policy and Governance and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"celebrates"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_evans_uw_search.search",
  "inputs": {
    "search": "celebrates",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://evans.uw.edu.

