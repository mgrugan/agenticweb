# Bisexual Resource Center

The official website of Bisexual Resource Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://biresource.org
- **API:** https://biresource.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find pages on the official website of Bisexual Resource Center

`social.usnonprofit_biresour_pages.search` · `GET /pages` · passed 3/3 live tests, ~2874 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bisexual Resource Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_biresour_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bisexual Resource Center

`social.usnonprofit_biresour_search.search` · `GET /search` · passed 3/3 live tests, ~3340 ms

Search all news and pages on the official website of Bisexual Resource Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"queerness"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_biresour_search.search",
  "inputs": {
    "search": "queerness",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://biresource.org.

## Not used

- `/posts`: failed live test: timeout

