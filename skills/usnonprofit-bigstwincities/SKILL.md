# Big Brothers Big Sisters of the Greater Twin Cities

The official website of Big Brothers Big Sisters of the Greater Twin Cities: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.bigstwincities.org
- **API:** https://www.bigstwincities.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Big Brothers Big Sisters of the Greater Tw…

`social.usnonprofit_bigstwin_news.search` · `GET /posts` · passed 3/3 live tests, ~2459 ms

Latest news, announcements and notices published on the official website of Big Brothers Big Sisters of the Greater Twin Cities, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bigstwin_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Big Brothers Big Sisters of the Greater…

`social.usnonprofit_bigstwin_pages.search` · `GET /pages` · passed 3/3 live tests, ~1161 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Big Brothers Big Sisters of the Greater Twin Cities.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bigstwin_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Big Brothers Big Sisters of the …

`social.usnonprofit_bigstwin_search.search` · `GET /search` · passed 3/3 live tests, ~1644 ms

Search all news and pages on the official website of Big Brothers Big Sisters of the Greater Twin Cities and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mentorship"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bigstwin_search.search",
  "inputs": {
    "search": "mentorship",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bigstwincities.org.

