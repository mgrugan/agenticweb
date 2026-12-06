# Associated Press-NORC Center for Public Affairs Research

The official website of Associated Press-NORC Center for Public Affairs Research: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://apnorc.org
- **API:** https://apnorc.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Associated Press-NORC Center for Public Af…

`social.usnonprofit_apnorc_news.search` · `GET /posts` · passed 3/3 live tests, ~577 ms

Latest news, announcements and notices published on the official website of Associated Press-NORC Center for Public Affairs Research, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_apnorc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Associated Press-NORC Center for Public…

`social.usnonprofit_apnorc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1556 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Associated Press-NORC Center for Public Affairs Research.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_apnorc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Associated Press-NORC Center for…

`social.usnonprofit_apnorc_search.search` · `GET /search` · passed 3/3 live tests, ~1535 ms

Search all news and pages on the official website of Associated Press-NORC Center for Public Affairs Research and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"krishna"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_apnorc_search.search",
  "inputs": {
    "search": "krishna",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://apnorc.org.

