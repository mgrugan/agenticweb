# OERSI (Open Educational Resources Search Index)

Search over 100,000 free, openly licensed teaching materials for higher education, with subject, licence, language and links.

- **Category:** education
- **Website:** https://oersi.org
- **API:** https://oersi.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search open educational resources by keyword

`education.oersi_open_resources_oer.search` · `GET /resources/api/search/oer_data/_search` · passed 3/3 live tests, ~1137 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"linear algebra"` |
| `size` | yes | integer | `5` |
| `from` | no | integer |  |

Example:

```json
{
  "action": "education.oersi_open_resources_oer.search",
  "inputs": {
    "q": "linear algebra",
    "size": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://oersi.org.

