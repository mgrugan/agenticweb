# RentReady Ontario LTB tools

Find the right Ontario LTB form, check 2026 versions, calculate notice dates and rent increases.

Hosted MCP server `https://lrmzrnyyfnkpoqplrgxj.supabase.co/functions/v1/mcp`, listed in the official MCP registry as `ca.rentreadyontario/ltb-tools`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find the right LTB form** (`search.ltb_tools_find_ltb_form.search`): Given an Ontario landlord's situation, return the Landlord and Tenant Board form(s) to use, in order, with the official PDF link, the current-version requirement, key deadline facts and the walkthrough video. Situations: rent (rent unpaid), late (rent always late), damage (damage, interference, overcrowding), illegal (illegal act or safety), ownuse (landlord/family/buyer needs the unit), repairs (demolition, conversion, major repairs), left (tenant moved out owing money), raise (rent increase), t5 (tenant filed a T5), order (an LTB order arrived).
- **Get one LTB form** (`search.ltb_tools_get_ltb_form.get`): Details for one Ontario LTB form by code (N4, N5, N6, N8, N12, N13, L1, L2, L9, L10, T5, N1, COS): official PDF link, version required, key facts, next step, walkthrough video.
- **Maximum guideline rent increase** (`search.ltb_tools_calculate_max_rent_increase.get`): Maximum legal Ontario guideline rent increase for a monthly rent, rounded down to the cent: 2.1% for increases taking effect in 2026, 1.9% for 2027. Applies to most units first occupied before Nov 15, 2018.
- **Which form versions are valid** (`search.ltb_tools_check_form_versions.get`): The version requirement for each of the 11 LTB forms replaced on Sept 21, 2026. Old versions of the 10 forms other than the N4 stopped being accepted November 30, 2026; use the updated N4 with the 7-day notice period.
- **Current Ontario LTB rules for small landlords** (`search.ltb_tools_get_rules.get`): The rule changes and standing deadlines Ontario small landlords most often get wrong (N4 7-day rule, N12 120/60 days, persistent late definition, arrears hearing rule, 15-day review deadline, rent guideline, deposit interest, lease and entry rules), with effective dates.
- **RentReady products and prices** (`search.ltb_tools_list_products.get`): RentReady Ontario products with prices in CAD, what is included, delivery, refund and cancellation terms, and purchase URLs.
