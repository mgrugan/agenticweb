# Barbarian Law

Ontario law firm: published fees with HST, contract questions, open times and booking.

Hosted MCP server `https://barbarianlaw.ca/wp-json/barbarian/v1/connector`, listed in the official MCP registry as `ca.barbarianlaw/connector`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Services and prices** (`tools.connector_list_services.get`): Lists the services of Barbarian Law, an Ontario law firm in Aurora, with the published price of each. Areas: business (companies, contracts, leases, buying or selling a business), real-estate (closings, refinancing, title), wills (wills, powers of attorney, marriage contracts), notary (notarization, independent legal advice).
- **What a service covers** (`tools.connector_get_service.get`): Gives what one service includes, what is quoted separately, and what the person should have ready.
- **Open times for a call or notary visit** (`tools.connector_open_times.get`): Reads open times for a free 30-minute call with the lawyer, Karim Eshqoor, or a notary visit in Aurora, each with a link to that time. Covers the next 28 days. It holds and books nothing.
- **Questions to check in a contract** (`tools.connector_contract_checklist.get`): Gives a list of questions to answer about a contract before signing it, by kind: commercial lease, service or supplier contract, NDA, employment or contractor agreement, loan, or any other contract. It takes only the kind. It does not receive or read the contract.
