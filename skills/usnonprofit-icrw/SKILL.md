# International Center for Research on Women

The official website of International Center for Research on Women: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.icrw.org
- **API:** https://www.icrw.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from International Center for Research on Women

`social.usnonprofit_icrw_news.search` · `GET /posts` · passed 3/3 live tests, ~1119 ms

Latest news, announcements and notices published on the official website of International Center for Research on Women, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_icrw_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of International Center for Research on Women

`social.usnonprofit_icrw_pages.search` · `GET /pages` · passed 3/3 live tests, ~1069 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of International Center for Research on Women.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_icrw_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of International Center for Researc…

`social.usnonprofit_icrw_search.search` · `GET /search` · passed 3/3 live tests, ~793 ms

Search all news and pages on the official website of International Center for Research on Women and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"imagine"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_icrw_search.search",
  "inputs": {
    "search": "imagine",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.icrw.org.
Publishes llms.txt.

