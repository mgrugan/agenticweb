# colornames.org

Get the crowd-voted everyday name of any colour from its hex code.

- **Category:** media
- **Website:** https://colornames.org/download/
- **API:** https://colornames.org
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Popular name of a colour

`media.colornames_colour.get` · `GET /search/json/` · passed 3/3 live tests, ~105 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `hex` | yes | string | `"FF0000"` |

Example:

```json
{
  "action": "media.colornames_colour.get",
  "inputs": {
    "hex": "FF0000"
  }
}
```

## Site map

Crawled 3 page(s) on https://colornames.org.

