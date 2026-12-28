# Israeli Real Estate and Legal Calculators

Israeli purchase and appreciation tax, court deadlines, limitation, notary fees, inheritance.

Hosted MCP server `https://notaryon.biz/mcp`, listed in the official MCP registry as `biz.notaryon/calculators`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Israeli notary fee** (`tools.calculators_notary_fee.get`): Israeli notary fees: the maximum fee a notary may charge under the Notaries Regulations (Service Fees), for signature certification, true copy, translation certification, will, affidavit, prenuptial agreement, life certificate, revocation of a power of attorney, noting of a bill, or any other act; with the after-hours surcharge, service outside the office and VAT. Uses the fee table of the official calculator of notaryon.biz (2026 amounts).
- **Intestate inheritance shares** (`tools.calculators_intestate_inheritance.get`): Israeli intestate succession (no will): who inherits and each heir's share under the Succession Law 1965, ss. 10-14 and 55 (spouse or cohabitant, children and grandchildren, parents, full and half siblings, grandparents, uncles and cousins), per stirpes, following the Supreme Court rulings BAM 785-03-26 (11.10.2026, half-siblings) and HCJ 5132/22 (2024). Flags questions not settled by binding Supreme Court authority.
- **Hague Apostille country check** (`tools.calculators_apostille_country_check.get`): Is a country (or territory) party to the Hague Apostille Convention in relation to Israel? Returns whether an Israeli document needs only an apostille or consular legalisation, based on the HCCH status table, including objections and territorial extensions.
- **Which Israeli court to file in** (`tools.calculators_court_jurisdiction.get`): Which Israeli court to file in: subject-matter jurisdiction (Magistrates' Court, District Court, Small Claims, Family Court, Labour Court, Administrative Court, religious courts, Registrar of Inheritance, Land Registry superintendent and more) and local jurisdiction (which judicial district), under the Courts Law, the Civil Procedure Regulations 2018, the Small Claims Regulations and the laws of the special courts. Runs the official jurisdiction calculator of il-law.co.il.
