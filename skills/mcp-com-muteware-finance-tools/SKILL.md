# Muteware finance tools

Check IBANs, EU VAT numbers (VIES) and e-invoices (XRechnung, Peppol), calculate VAT, test data.

Hosted MCP server `https://muteware.com/mcp`, listed in the official MCP registry as `com.muteware/finance-tools`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Make test IBANs** (`finance.finance_tools_generate_test_iban.get`): Makes random IBANs that pass every check (length, national check digits, IBAN check digits) for testing forms and software. Countries: DE, AT, CH, NL, BE, ES, FR, IT, GB, IE, PT, LU, GR, DK, PL, NO, SE, FI, CZ, SK, SI, HU, RO, BG, HR, EE, LV, LT, MT, CY, IS, LI. Give a two letter country to get IBANs of that country, or leave it out for a random country per IBAN, and ask for 1 to 20 at a time. Use it when you need sample data; use validate_iban to check an IBAN you were given and calculate_iban to build the IBAN of a real bank code and account number. A country outside the list returns ok fals
- **Make Dutch test BSNs** (`finance.finance_tools_generate_test_bsn.get`): Makes random nine digit numbers that pass the 11 test of the Dutch citizen service number (BSN), for testing forms and software. These are made up numbers: by chance one can equal the BSN of a real person, so use them only as test data.
