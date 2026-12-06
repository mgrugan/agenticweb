# American Neurogastroenterology and Motility Society

The official website of American Neurogastroenterology and Motility Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.motilitysociety.org
- **API:** https://www.motilitysociety.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Neurogastroenterology and Motilit…

`social.usnonprofit_motility_news.search` · `GET /posts` · passed 3/3 live tests, ~865 ms

Latest news, announcements and notices published on the official website of American Neurogastroenterology and Motility Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_motility_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Neurogastroenterology and Moti…

`social.usnonprofit_motility_pages.search` · `GET /pages` · passed 3/3 live tests, ~1202 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Neurogastroenterology and Motility Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_motility_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Neurogastroenterology a…

`social.usnonprofit_motility_search.search` · `GET /search` · passed 3/3 live tests, ~946 ms

Search all news and pages on the official website of American Neurogastroenterology and Motility Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_motility_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.motilitysociety.org.

