# OpenFisca France

French tax and social security rules as data: the minimum wage (SMIC), social security ceiling, VAT rate and thousands of other legal parameters with their history.

- **Category:** government
- **Website:** https://api.fr.openfisca.org/latest/swagger
- **API:** https://api.fr.openfisca.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Value history of a French tax or payroll parameter

`government.openfisca_france_tax.get` · `GET /latest/parameter/{id}` · passed 3/3 live tests, ~336 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"marche_travail.salaire_minimum.smic.smic_b_horaire"` |

Example:

```json
{
  "action": "government.openfisca_france_tax.get",
  "inputs": {
    "id": "marche_travail.salaire_minimum.smic.smic_b_horaire"
  }
}
```

### Definition of a French tax-benefit variable

`government.openfisca_france_tax2.get` · `GET /latest/variable/{id}` · passed 3/3 live tests, ~273 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"salaire_net"` |

Example:

```json
{
  "action": "government.openfisca_france_tax2.get",
  "inputs": {
    "id": "salaire_net"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.fr.openfisca.org.

