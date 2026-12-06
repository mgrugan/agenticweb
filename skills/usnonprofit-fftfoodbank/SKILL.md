# Food For Thought

The official website of Food For Thought: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://fftfoodbank.org
- **API:** https://fftfoodbank.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Food For Thought

`social.usnonprofit_fftfoodb_news.search` · `GET /posts` · passed 3/3 live tests, ~1515 ms

Latest news, announcements and notices published on the official website of Food For Thought, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fftfoodb_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Food For Thought

`social.usnonprofit_fftfoodb_pages.search` · `GET /pages` · passed 3/3 live tests, ~1333 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Food For Thought.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fftfoodb_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Food For Thought

`social.usnonprofit_fftfoodb_search.search` · `GET /search` · passed 3/3 live tests, ~1093 ms

Search all news and pages on the official website of Food For Thought and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"lifeline"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_fftfoodb_search.search",
  "inputs": {
    "search": "lifeline",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fftfoodbank.org.

