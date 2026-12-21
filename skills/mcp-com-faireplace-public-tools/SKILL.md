# FairePlace: French rental tools

French rental tools: draft a lease to e-sign on FairePlace, rent control, IRL, deposit, receipts.

Hosted MCP server `https://mcp.faireplace.com/mcp`, listed in the official MCP registry as `com.faireplace/public-tools`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List rent-controlled territories (encadrement des loyers)** (`tools.public_tools_list_rent_control_territorie.get`): List the French territories where rent levels are capped (encadrement des loyers) and their postal codes. FR : villes à loyers encadrés, territoires de l'encadrement.
- **Latest IRL index published by INSEE** (`tools.public_tools_get_latest_irl.get`): Return the latest IRL (indice de référence des loyers) published by INSEE, with its quarter and yearly change. Corsica and overseas have their own index. FR : dernier IRL, indice de référence des loyers.
- **IRL values by quarter (history)** (`tools.public_tools_get_irl_history.get`): Return the IRL values (indice de référence des loyers, INSEE) by quarter, most recent first, to find the value of a lease's reference quarter. FR : historique de l'IRL, valeurs par trimestre.
- **Lease information notice PDF (notice d'information)** (`tools.public_tools_generate_notice_information.get`): The official information notice (arrêté du 29 mai 2015) to attach to a residential lease (empty or furnished). No input. FR : notice d'information, annexe du bail. Returns a link to view and download the PDF; nothing is stored.
- **Tenant repairs list PDF (réparations locatives)** (`tools.public_tools_generate_reparations_locativ.get`): List of the repairs payable by the tenant (décret 87-712). No input. FR : réparations locatives. Returns a link to view and download the PDF; nothing is stored.
