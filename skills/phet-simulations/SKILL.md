# PhET Interactive Simulations

Look up the free PhET science and maths simulations from the University of Colorado: titles, topics, grade levels, languages and links to run them in class.

- **Category:** education
- **Website:** https://phet.colorado.edu/
- **API:** https://phet.colorado.edu
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get details of one simulation, or all of them if no name is given

`education.phet_simulations_simulations.list` · `GET /services/metadata/1.3/simulations` · passed 3/3 live tests, ~102 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |
| `type` | yes | string | `"html"` |
| `locale` | yes | string | `"en"` |
| `simulation` | yes | string | `"forces-and-motion-basics"` |

Example:

```json
{
  "action": "education.phet_simulations_simulations.list",
  "inputs": {
    "format": "json",
    "type": "html",
    "locale": "en",
    "simulation": "forces-and-motion-basics"
  }
}
```

## Site map

Crawled 3 page(s) on https://phet.colorado.edu.

