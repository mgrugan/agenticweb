# Overseen

Yearly tax filings of a US LLC with a non-resident founder: 5472, 1065, FBAR, advisor checks.

Hosted MCP server `https://overseen.app/api/mcp`, listed in the official MCP registry as `app.overseen/overseen`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a real office or coworking address** (`tools.overseen_find_real_office.search`): Virtual offices backed by a real centre (coworking or serviced offices where the founder can also work), in a city, cheapest first, from the Wezoo and workin.space marketplaces. Mass registered-agent addresses are left out. In the UK each result shows how many active companies already use the address. For a US LLC the registered agent stays in the state of formation; this address is the company's business address. The user enquires or books on the operator's page.
- **What a form in the founder's dashboard needs** (`tools.overseen_get_form_data.get`): The founder's dashboard prepares each filing as a PDF, free, in the founder's own browser: Form 5472 with the pro forma Form 1120 (official IRS PDF), the Delaware or Wyoming yearly filing, the EU One Stop Shop VAT return, Italy's Quadro RW and IVAFE, Spain's Modelo 720 and 721, and the founder's own forms in India, Canada, the United Kingdom, Türkiye, Nigeria, Pakistan, Brazil, China, Germany, Thailand and Portugal (with the NHR sheet). This returns the values a form needs, each with its key, and where to take the figures from (Mercury, Stripe or Paddle, with their own connectors). Give the fo
