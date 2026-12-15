# Lavish Skin by Nelly

Services, prices, FAQ, open times and booking links of Lavish Skin by Nelly, a spa in Mahopac, NY.

Hosted MCP server `https://lavishskinbynelly.com/mcp`, listed in the official MCP registry as `com.lavishskinbynelly/lavish`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Business information** (`tools.lavish_get_business_info.get`): Name, address, phone, email, website, hours, map link, license line, new client offer, policies, booking and gift card links, the day prices were last changed, and any dated offer running now.
- **List services** (`tools.lavish_list_services.get`): Services with their options, length, price, page and booking link. Filter by category, highest price or longest length.
- **Get one service** (`tools.lavish_get_service.get`): One service: summary, options, FAQ, who it may not suit (from the spa's terms or the service's own page, with that page's link), and its booking link.
- **Search the FAQ** (`tools.lavish_search_faq.search`): Questions and answers from the site that match the words of a query, each with its source page.
- **Open times** (`tools.lavish_get_availability.get`): Open start times for one service option over up to 7 days from a date, in New York time, each with a link that opens the booking page on that time. While online booking is not open it says so and returns no times.
- **Get a booking link** (`tools.lavish_get_booking_link.get`): The booking links for a service's options, or the free consultation link if no service is given. With an option, a date and a time it returns the one link for that time. The person books themselves; this server cannot book.
