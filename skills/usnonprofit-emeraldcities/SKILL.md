# Emerald Cities Collaborative

The official website of Emerald Cities Collaborative: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://emeraldcities.org
- **API:** https://emeraldcities.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Emerald Cities Collaborative

`social.usnonprofit_emeraldc_news.search` · `GET /posts` · passed 3/3 live tests, ~850 ms

Latest news, announcements and notices published on the official website of Emerald Cities Collaborative, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_emeraldc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Emerald Cities Collaborative

`social.usnonprofit_emeraldc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1108 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Emerald Cities Collaborative.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_emeraldc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://emeraldcities.org.

## Not used

- `/search`: failed live test: empty list

