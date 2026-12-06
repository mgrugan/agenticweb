# Save the Family

The official website of Save the Family: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://savethefamily.org
- **API:** https://savethefamily.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Save the Family

`social.usnonprofit_savethef_news.search` · `GET /posts` · passed 3/3 live tests, ~3169 ms

Latest news, announcements and notices published on the official website of Save the Family, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_savethef_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Save the Family

`social.usnonprofit_savethef_pages.search` · `GET /pages` · passed 3/3 live tests, ~1709 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Save the Family.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_savethef_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Save the Family

`social.usnonprofit_savethef_search.search` · `GET /search` · passed 3/3 live tests, ~1588 ms

Search all news and pages on the official website of Save the Family and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"univision"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_savethef_search.search",
  "inputs": {
    "search": "univision",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://savethefamily.org.

