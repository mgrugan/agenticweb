# Blessings in a Backpack

The official website of Blessings in a Backpack: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.blessingsinabackpack.org
- **API:** https://www.blessingsinabackpack.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Blessings in a Backpack

`social.usnonprofit_blessing_news.search` · `GET /posts` · passed 3/3 live tests, ~573 ms

Latest news, announcements and notices published on the official website of Blessings in a Backpack, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_blessing_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Blessings in a Backpack

`social.usnonprofit_blessing_pages.search` · `GET /pages` · passed 3/3 live tests, ~822 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Blessings in a Backpack.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_blessing_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Blessings in a Backpack

`social.usnonprofit_blessing_search.search` · `GET /search` · passed 3/3 live tests, ~812 ms

Search all news and pages on the official website of Blessings in a Backpack and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"customers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_blessing_search.search",
  "inputs": {
    "search": "customers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.blessingsinabackpack.org.

