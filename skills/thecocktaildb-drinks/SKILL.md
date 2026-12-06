# TheCocktailDB

Cocktail and drink recipes: ingredients, measures, glass and instructions for thousands of drinks.

- **Category:** food
- **Website:** https://www.thecocktaildb.com/api.php
- **API:** https://www.thecocktaildb.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### A random cocktail recipe

`food.thecocktaildb_drinks_cocktails.get` · `GET /api/json/v1/1/random.php` · passed 3/3 live tests, ~184 ms

Example:

```json
{
  "action": "food.thecocktaildb_drinks_cocktails.get",
  "inputs": {}
}
```

### Find a cocktail recipe by name

`food.thecocktaildb_drinks_cocktails.search` · `GET /api/json/v1/1/search.php` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `s` | yes | string | `"margarita"` |

Example:

```json
{
  "action": "food.thecocktaildb_drinks_cocktails.search",
  "inputs": {
    "s": "margarita"
  }
}
```

### Full recipe for a cocktail ID

`food.thecocktaildb_drinks_cocktails2.get` · `GET /api/json/v1/1/lookup.php` · passed 3/3 live tests, ~130 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `i` | yes | string | `"11007"` |

Example:

```json
{
  "action": "food.thecocktaildb_drinks_cocktails2.get",
  "inputs": {
    "i": "11007"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.thecocktaildb.com.
Forms found: 4 (4 search).

