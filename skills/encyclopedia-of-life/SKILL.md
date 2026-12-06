# Encyclopedia of Life

Search the Smithsonian-hosted Encyclopedia of Life for any animal, plant or fungus and get its page id and names.

- **Category:** science
- **Website:** https://eol.org/docs/what-is-eol/classic-apis
- **API:** https://eol.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search species pages by name

`science.encyclopedia_of_life_biodiversity.search` · `GET /api/search/1.0.json` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"monarch butterfly"` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "science.encyclopedia_of_life_biodiversity.search",
  "inputs": {
    "q": "monarch butterfly"
  }
}
```

## Site map

Crawled 1 page(s) on https://eol.org.

