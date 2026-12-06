# Foster & Adoptive Care Coalition

The official website of Foster & Adoptive Care Coalition: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.foster-adopt.org
- **API:** https://www.foster-adopt.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Foster & Adoptive Care Coalition

`social.usnonprofit_foster_a_news.search` · `GET /posts` · passed 3/3 live tests, ~694 ms

Latest news, announcements and notices published on the official website of Foster & Adoptive Care Coalition, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_foster_a_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Foster & Adoptive Care Coalition

`social.usnonprofit_foster_a_pages.search` · `GET /pages` · passed 3/3 live tests, ~1708 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Foster & Adoptive Care Coalition.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_foster_a_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Foster & Adoptive Care Coalition

`social.usnonprofit_foster_a_search.search` · `GET /search` · passed 3/3 live tests, ~3277 ms

Search all news and pages on the official website of Foster & Adoptive Care Coalition and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"fostering"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_foster_a_search.search",
  "inputs": {
    "search": "fostering",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.foster-adopt.org.
Publishes llms.txt.

