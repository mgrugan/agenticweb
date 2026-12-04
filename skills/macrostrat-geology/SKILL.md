# Macrostrat Geology

Look up the geological time scale, minerals and rock types: names, ages in millions of years, chemical formulas and classes.

- **Category:** science
- **Website:** https://macrostrat.org/api
- **API:** https://macrostrat.org
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the periods of a geological time scale with their ages

`science.macrostrat_geology_geology.list` · `GET /api/v2/defs/intervals` · passed 3/3 live tests, ~25 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `timescale` | yes | string | `"international periods"` |

Example:

```json
{
  "action": "science.macrostrat_geology_geology.list",
  "inputs": {
    "timescale": "international periods"
  }
}
```

### Get the formula, hardness and class of a mineral

`science.macrostrat_geology_geology2.list` · `GET /api/v2/defs/minerals` · passed 3/3 live tests, ~24 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `mineral` | yes | string | `"quartz"` |

Example:

```json
{
  "action": "science.macrostrat_geology_geology2.list",
  "inputs": {
    "mineral": "quartz"
  }
}
```

### List rock types of a class

`science.macrostrat_geology_geology3.list` · `GET /api/v2/defs/lithologies` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lith_class` | yes | string | `"igneous"` |

Example:

```json
{
  "action": "science.macrostrat_geology_geology3.list",
  "inputs": {
    "lith_class": "igneous"
  }
}
```

## Site map

Crawled 1 page(s) on https://macrostrat.org.

