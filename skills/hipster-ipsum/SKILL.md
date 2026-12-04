# Hipster Ipsum

Generate quirky hipster-flavoured placeholder text for design mock-ups and drafts.

- **Category:** text
- **Website:** https://hipsum.co/the-api/
- **API:** https://hipsum.co
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Generate placeholder sentences

`text.hipster_ipsum_lorem.get` · `GET /api/` · passed 3/3 live tests, ~273 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `type` | yes | string | `"hipster-centric"` |
| `sentences` | no | integer |  |

Example:

```json
{
  "action": "text.hipster_ipsum_lorem.get",
  "inputs": {
    "type": "hipster-centric"
  }
}
```

## Site map

Crawled 3 page(s) on https://hipsum.co.
Forms found: 1 (0 search).

