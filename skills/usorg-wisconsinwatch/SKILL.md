# Wisconsin Center for Investigative Journalism

The official website of Wisconsin Center for Investigative Journalism: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://wisconsinwatch.org
- **API:** https://wisconsinwatch.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Wisconsin Center for Investigative Journalism

`business.usorg_wisconsinwatch_news.search` · `GET /posts` · passed 3/3 live tests, ~943 ms

Latest news, announcements and notices published on the official website of Wisconsin Center for Investigative Journalism, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_wisconsinwatch_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Wisconsin Center for Investigative Jour…

`business.usorg_wisconsinwatch_pages.search` · `GET /pages` · passed 3/3 live tests, ~1828 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Wisconsin Center for Investigative Journalism.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_wisconsinwatch_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Wisconsin Center for Investigati…

`business.usorg_wisconsinwatch_search.search` · `GET /search` · passed 3/3 live tests, ~2111 ms

Search all news and pages on the official website of Wisconsin Center for Investigative Journalism and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"department"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_wisconsinwatch_search.search",
  "inputs": {
    "search": "department",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://wisconsinwatch.org.

