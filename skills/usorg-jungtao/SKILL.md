# Jung Tao School of Classical Chinese Medicine

The official website of Jung Tao School of Classical Chinese Medicine: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://jungtao.edu
- **API:** https://jungtao.edu/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jung Tao School of Classical Chinese Medicine

`business.usorg_jungtao_news.search` · `GET /posts` · passed 3/3 live tests, ~1121 ms

Latest news, announcements and notices published on the official website of Jung Tao School of Classical Chinese Medicine, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_jungtao_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jung Tao School of Classical Chinese Me…

`business.usorg_jungtao_pages.search` · `GET /pages` · passed 3/3 live tests, ~1305 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jung Tao School of Classical Chinese Medicine.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_jungtao_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jung Tao School of Classical Chi…

`business.usorg_jungtao_search.search` · `GET /search` · passed 3/3 live tests, ~1466 ms

Search all news and pages on the official website of Jung Tao School of Classical Chinese Medicine and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"complement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_jungtao_search.search",
  "inputs": {
    "search": "complement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://jungtao.edu.

