# Newton Maths

Work out algebra and calculus answers: simplify, factor, differentiate, integrate and find zeroes of an expression, to make or check worksheet answers.

- **Category:** education
- **Website:** https://github.com/aunyks/newton-api
- **API:** https://newton.vercel.app
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Differentiate an expression

`education.newton_maths_maths.get` · `GET /api/v2/derive/{expression}` · passed 3/3 live tests, ~132 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `expression` | yes | string | `"x^2"` |

Example:

```json
{
  "action": "education.newton_maths_maths.get",
  "inputs": {
    "expression": "x^2"
  }
}
```

### Integrate an expression

`education.newton_maths_maths2.get` · `GET /api/v2/integrate/{expression}` · passed 3/3 live tests, ~171 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `expression` | yes | string | `"x^2"` |

Example:

```json
{
  "action": "education.newton_maths_maths2.get",
  "inputs": {
    "expression": "x^2"
  }
}
```

### Apply a maths operation to an expression

`education.newton_maths_maths3.get` · `GET /api/v2/{operation}/{expression}` · passed 3/3 live tests, ~181 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `operation` | yes | string | `"factor"` |
| `expression` | yes | string | `"x^2-1"` |

Example:

```json
{
  "action": "education.newton_maths_maths3.get",
  "inputs": {
    "operation": "factor",
    "expression": "x^2-1"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

