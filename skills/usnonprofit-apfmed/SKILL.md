# American Healthcare Professionals and Friends for Medicine in Israel

The official website of American Healthcare Professionals and Friends for Medicine in Israel: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://apfmed.org
- **API:** https://apfmed.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Healthcare Professionals and Frie…

`social.usnonprofit_apfmed_news.search` · `GET /posts` · passed 3/3 live tests, ~512 ms

Latest news, announcements and notices published on the official website of American Healthcare Professionals and Friends for Medicine in Israel, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_apfmed_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Healthcare Professionals and F…

`social.usnonprofit_apfmed_pages.search` · `GET /pages` · passed 3/3 live tests, ~854 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Healthcare Professionals and Friends for Medicine in Israel.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_apfmed_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Healthcare Professional…

`social.usnonprofit_apfmed_search.search` · `GET /search` · passed 3/3 live tests, ~1446 ms

Search all news and pages on the official website of American Healthcare Professionals and Friends for Medicine in Israel and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"annual"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_apfmed_search.search",
  "inputs": {
    "search": "annual",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://apfmed.org.

