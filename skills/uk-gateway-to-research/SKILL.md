# UKRI Gateway to Research

Search UK publicly funded research and innovation projects, the organisations taking part and the grants awarded.

- **Category:** science
- **Website:** https://gtr.ukri.org/resources/api.html
- **API:** https://gtr.ukri.org
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search funded projects

`science.uk_gateway_to_resear_research.search` · `GET /gtr/api/projects` · passed 3/3 live tests, ~618 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"hydrogen"` |
| `s` | no | integer |  |
| `p` | no | integer |  |

Example:

```json
{
  "action": "science.uk_gateway_to_resear_research.search",
  "inputs": {
    "q": "hydrogen"
  }
}
```

### Search organisations in funded projects

`science.uk_gateway_to_resear_research2.search` · `GET /gtr/api/organisations` · passed 3/3 live tests, ~1283 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"rolls"` |
| `s` | no | integer |  |

Example:

```json
{
  "action": "science.uk_gateway_to_resear_research2.search",
  "inputs": {
    "q": "rolls"
  }
}
```

### List grant awards

`science.uk_gateway_to_resear_research3.search` · `GET /gtr/api/funds` · passed 3/3 live tests, ~560 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `s` | yes | integer | `10` |
| `p` | no | integer |  |

Example:

```json
{
  "action": "science.uk_gateway_to_resear_research3.search",
  "inputs": {
    "s": 10
  }
}
```

## Site map

Crawled 3 page(s) on https://gtr.ukri.org.
Forms found: 3 (0 search).
Publishes llms.txt.

