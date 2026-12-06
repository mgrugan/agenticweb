# Denver Community Cu D.B.A. Zing Cu Credit Union

The official website of Denver Community Cu D.B.A. Zing Cu Credit Union (Denver, CO): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://myzing.com
- **API:** https://myzing.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Denver Community Cu D.B.A. Zing Cu Credit …

`finance.uscu_myzing_news.search` · `GET /posts` · passed 3/3 live tests, ~1555 ms

Latest news, announcements and notices published on the official website of Denver Community Cu D.B.A. Zing Cu Credit Union (Denver, CO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_myzing_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Denver Community Cu D.B.A. Zing Cu Cred…

`finance.uscu_myzing_pages.search` · `GET /pages` · passed 3/3 live tests, ~656 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Denver Community Cu D.B.A. Zing Cu Credit Union (Denver, CO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_myzing_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Denver Community Cu D.B.A. Zing …

`finance.uscu_myzing_search.search` · `GET /search` · passed 3/3 live tests, ~860 ms

Search all news and pages on the official website of Denver Community Cu D.B.A. Zing Cu Credit Union (Denver, CO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"checking"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_myzing_search.search",
  "inputs": {
    "search": "checking",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://myzing.com.

