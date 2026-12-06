# PubChem Chemistry Facts

Get reference facts about chemical elements and compounds from the US National Library of Medicine, such as melting point, boiling point and uses.

- **Category:** science
- **Website:** https://pubchem.ncbi.nlm.nih.gov/docs/pug-view
- **API:** https://pubchem.ncbi.nlm.nih.gov
- **robots.txt:** 49 rules apply, crawl delay 5s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the full fact sheet of a chemical element

`science.pubchem_chemistry_fa_chemistry.get` · `GET /rest/pug_view/data/element/{atomicNumber}/JSON` · passed 3/3 live tests, ~294 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `atomicNumber` | yes | integer | `8` |

Example:

```json
{
  "action": "science.pubchem_chemistry_fa_chemistry.get",
  "inputs": {
    "atomicNumber": 8
  }
}
```

### Get one section of facts about a compound

`science.pubchem_chemistry_fa_chemistry2.get` · `GET /rest/pug_view/data/compound/{cid}/JSON` · passed 3/3 live tests, ~1210 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cid` | yes | integer | `962` |
| `heading` | yes | string | `"Melting Point"` |

Example:

```json
{
  "action": "science.pubchem_chemistry_fa_chemistry2.get",
  "inputs": {
    "cid": 962,
    "heading": "Melting Point"
  }
}
```

## Site map

Crawled 1 page(s) on https://pubchem.ncbi.nlm.nih.gov.

