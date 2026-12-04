# Gold & Silver Company

Official documentation of a Belgian precious metals dealer and refinery (FR/EN/NL).

Hosted MCP server `https://ask.goldandsilvercompany.com/mcp`, listed in the official MCP registry as `com.goldandsilvercompany/porte`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Question à Gold & Silver Company** (`developer.porte_ask.get`): Ask Gold & Silver Company any question about its services: buying and selling gold and silver, payments, taxes, safes, shipping, appraisals. Answers come only from the official documentation, in FR/EN/NL. Returns the answer text, the sources and NLWeb results.
- **Règles de Gold & Silver Company** (`developer.porte_regles_gsc.get`): Fixed rules of Gold & Silver Company, structured and in words: tva (VAT on gold and silver, purchase and sale, private or professional), especes (cash ceilings), documents (private or professional client), horaires (opening hours), delais (order form validity, shipping, payment), rendez_vous (appointment policy), livraison (insured delivery), perimetre (what GSC buys and does not buy).
- **Agence : accès, horaires, ouvert maintenant** (`developer.porte_agence.get`): Gold & Silver Company's agency in Dottignies (Mouscron), Belgium: address, map link, phone, opening hours, whether it is open right now (or at a given date-time, Brussels time) and the next opening, appointment rule (from 1 kg of gold), private car park, access. Belgian public holidays and exceptional closures are taken into account.
- **Location de coffres sécurisés** (`developer.porte_coffres.get`): Safe-deposit box rental at Gold & Silver Company (outside the banking system): the four box sizes with dimensions and yearly price, the numbered non-nominative custody, documents required, payment, notice period, access hours, security, confidentiality and prohibited contents. Availability is not provided (call the agency).
- **Glossaire et conversions de l'or** (`developer.porte_glossaire.get`): Definitions of precious-metal terms (fineness, carat, fine gold, troy ounce, spot price, premium, bar, bullion coin, hallmarks, gold-plated, silver standards, assay, refining, buying grid, VAT, Latin Monetary Union, certificate, dental gold) and exact conversions: weight + fineness → fine metal, troy ounces ↔ grams, carats ↔ thousandths. No prices (use cotation).
