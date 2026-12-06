# American Association for Geriatric Psychiatry

The official website of American Association for Geriatric Psychiatry: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://aagponline.org
- **API:** https://aagponline.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Association for Geriatric Psychiatry

`social.usnonprofit_aagponli_news.search` · `GET /posts` · passed 3/3 live tests, ~3353 ms

Latest news, announcements and notices published on the official website of American Association for Geriatric Psychiatry, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aagponli_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Association for Geriatric Psyc…

`social.usnonprofit_aagponli_pages.search` · `GET /pages` · passed 3/3 live tests, ~3804 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Association for Geriatric Psychiatry.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aagponli_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Association for Geriatr…

`social.usnonprofit_aagponli_search.search` · `GET /search` · passed 3/3 live tests, ~3138 ms

Search all news and pages on the official website of American Association for Geriatric Psychiatry and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"membership"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aagponli_search.search",
  "inputs": {
    "search": "membership",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://aagponline.org.

