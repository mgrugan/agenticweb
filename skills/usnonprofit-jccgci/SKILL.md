# Jewish Community Council of Greater Coney Island

The official website of Jewish Community Council of Greater Coney Island: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.jccgci.org
- **API:** https://www.jccgci.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jewish Community Council of Greater Coney …

`social.usnonprofit_jccgci_news.search` · `GET /posts` · passed 3/3 live tests, ~1414 ms

Latest news, announcements and notices published on the official website of Jewish Community Council of Greater Coney Island, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jccgci_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jewish Community Council of Greater Con…

`social.usnonprofit_jccgci_pages.search` · `GET /pages` · passed 3/3 live tests, ~1706 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jewish Community Council of Greater Coney Island.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jccgci_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jewish Community Council of Grea…

`social.usnonprofit_jccgci_search.search` · `GET /search` · passed 3/3 live tests, ~1626 ms

Search all news and pages on the official website of Jewish Community Council of Greater Coney Island and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"congresswoman"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_jccgci_search.search",
  "inputs": {
    "search": "congresswoman",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.jccgci.org.

