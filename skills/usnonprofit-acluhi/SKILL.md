# ACLU of Hawai‘i

The official website of ACLU of Hawai‘i: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.acluhi.org
- **API:** https://www.acluhi.org/wp-json/wp/v2
- **robots.txt:** 14 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from ACLU of Hawai‘i

`social.usnonprofit_acluhi_news.search` · `GET /posts` · passed 3/3 live tests, ~3069 ms

Latest news, announcements and notices published on the official website of ACLU of Hawai‘i, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_acluhi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of ACLU of Hawai‘i

`social.usnonprofit_acluhi_pages.search` · `GET /pages` · passed 3/3 live tests, ~2260 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of ACLU of Hawai‘i.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_acluhi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of ACLU of Hawai‘i

`social.usnonprofit_acluhi_search.search` · `GET /search` · passed 3/3 live tests, ~924 ms

Search all news and pages on the official website of ACLU of Hawai‘i and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"newsletter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_acluhi_search.search",
  "inputs": {
    "search": "newsletter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.acluhi.org.

