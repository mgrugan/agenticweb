# Austrian Legal Information System (RIS)

Search Austrian federal law and court decisions: consolidated statutes such as the VAT Act and rulings of the Supreme Administrative Court on tax matters.

- **Category:** government
- **Website:** https://data.bka.gv.at/ris/ogd/v2.6/Documents/Dokumentation_OGD-RIS_API.pdf
- **API:** https://data.bka.gv.at
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search consolidated Austrian federal law

`government.austria_ris_law.get` · `GET /ris/api/v2.6/Bundesrecht` · passed 3/3 live tests, ~281 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `Applikation` | yes | string | `"BrKons"` |
| `Titel` | yes | string | `"Umsatzsteuergesetz"` |
| `DokumenteProSeite` | no | string |  |

Example:

```json
{
  "action": "government.austria_ris_law.get",
  "inputs": {
    "Applikation": "BrKons",
    "Titel": "Umsatzsteuergesetz"
  }
}
```

### Search Supreme Administrative Court decisions

`government.austria_ris_law2.get` · `GET /ris/api/v2.6/Judikatur` · passed 3/3 live tests, ~326 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `Applikation` | yes | string | `"Vwgh"` |
| `Suchworte` | yes | string | `"Vorsteuer"` |
| `DokumenteProSeite` | no | string |  |

Example:

```json
{
  "action": "government.austria_ris_law2.get",
  "inputs": {
    "Applikation": "Vwgh",
    "Suchworte": "Vorsteuer"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.bka.gv.at.

