# Second Harvest Food Bank of East Central Indiana

The official website of Second Harvest Food Bank of East Central Indiana: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://curehunger.org
- **API:** https://curehunger.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Second Harvest Food Bank of East Central I…

`social.usnonprofit_curehung_news.search` · `GET /posts` · passed 3/3 live tests, ~3747 ms

Latest news, announcements and notices published on the official website of Second Harvest Food Bank of East Central Indiana, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_curehung_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Second Harvest Food Bank of East Centra…

`social.usnonprofit_curehung_pages.search` · `GET /pages` · passed 3/3 live tests, ~3364 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Second Harvest Food Bank of East Central Indiana.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_curehung_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Second Harvest Food Bank of East…

`social.usnonprofit_curehung_search.search` · `GET /search` · passed 3/3 live tests, ~2862 ms

Search all news and pages on the official website of Second Harvest Food Bank of East Central Indiana and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"wednesday"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_curehung_search.search",
  "inputs": {
    "search": "wednesday",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://curehunger.org.

