# Human Options

The official website of Human Options: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://humanoptions.org
- **API:** https://humanoptions.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Human Options

`social.usnonprofit_humanopt_news.search` · `GET /posts` · passed 3/3 live tests, ~1548 ms

Latest news, announcements and notices published on the official website of Human Options, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_humanopt_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Human Options

`social.usnonprofit_humanopt_pages.search` · `GET /pages` · passed 3/3 live tests, ~794 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Human Options.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_humanopt_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Human Options

`social.usnonprofit_humanopt_search.search` · `GET /search` · passed 3/3 live tests, ~1098 ms

Search all news and pages on the official website of Human Options and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"farah"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_humanopt_search.search",
  "inputs": {
    "search": "farah",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://humanoptions.org.
Publishes llms.txt.

