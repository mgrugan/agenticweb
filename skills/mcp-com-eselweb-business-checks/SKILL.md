# Esel business checks

Free checks for local business websites: contact paths, AI crawlers, venue and contractor data.

Hosted MCP server `https://eselweb.com/mcp`, listed in the official MCP registry as `com.eselweb/business-checks`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Google Business Profile checklist** (`places.business_checks_google_business_profile_chec.get`): Score a Google Business Profile against the steps Google lists in its own help page 'Tips to improve your local ranking on Google': verification, complete and accurate information (address, hours and special hours, category, attributes), replies to reviews, photos and videos. The caller supplies the profile facts, for example read from the public profile or asked from the owner. This tool does not read Google. Optionally compares the profile phone with the phone on the website.
- **Website quote check** (`places.business_checks_website_quote_check.get`): Work out what a website quote costs over one and three years from its setup fee, monthly fee, months included and yearly extras, and list what the quote leaves unanswered (domain ownership, renewal price, who edits the site). Returns Esel's own published price computed the same way as one labelled reference. It holds no market price survey and does not judge whether a quote is fair.
- **Home service business website data by state and city** (`places.business_checks_home_service_market_data.get`): Look up counts from Esel's December 2026 extract of 20,705 Google Places records for six US home service trades (roofing, plumbing, hvac, landscaping, remodeling, flooring): how many records have an empty website field, link to a plain http site or link to an https site, by trade, state or search city. Use to answer how common it is for local trades to have no website in a given area. Areas are search labels, an empty field does not prove the business has no website, and groups under 30 records are not returned.
