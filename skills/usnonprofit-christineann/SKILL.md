# Christine Ann Domestic Abuse Services

The official website of Christine Ann Domestic Abuse Services: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.christineann.net
- **API:** https://www.christineann.net/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Christine Ann Domestic Abuse Services

`social.usnonprofit_christin_news.search` · `GET /posts` · passed 3/3 live tests, ~3186 ms

Latest news, announcements and notices published on the official website of Christine Ann Domestic Abuse Services, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_christin_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Christine Ann Domestic Abuse Services

`social.usnonprofit_christin_pages.search` · `GET /pages` · passed 3/3 live tests, ~2149 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Christine Ann Domestic Abuse Services.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_christin_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Christine Ann Domestic Abuse Ser…

`social.usnonprofit_christin_search.search` · `GET /search` · passed 3/3 live tests, ~2605 ms

Search all news and pages on the official website of Christine Ann Domestic Abuse Services and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"purse"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_christin_search.search",
  "inputs": {
    "search": "purse",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.christineann.net.
Publishes llms.txt.

