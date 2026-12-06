# Organization for the Defense of Lemkivshchyna

The official website of Organization for the Defense of Lemkivshchyna: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.lemko-ool.com
- **API:** https://www.lemko-ool.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Organization for the Defense of Lemkivshchyna

`social.usnonprofit_lemko_oo_news.search` · `GET /posts` · passed 3/3 live tests, ~3859 ms

Latest news, announcements and notices published on the official website of Organization for the Defense of Lemkivshchyna, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lemko_oo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Organization for the Defense of Lemkivs…

`social.usnonprofit_lemko_oo_pages.search` · `GET /pages` · passed 3/3 live tests, ~3708 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Organization for the Defense of Lemkivshchyna.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lemko_oo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Organization for the Defense of …

`social.usnonprofit_lemko_oo_search.search` · `GET /search` · passed 3/3 live tests, ~3828 ms

Search all news and pages on the official website of Organization for the Defense of Lemkivshchyna and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"lemkivshchyna"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_lemko_oo_search.search",
  "inputs": {
    "search": "lemkivshchyna",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.lemko-ool.com.

