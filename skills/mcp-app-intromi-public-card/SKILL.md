# Intromi public card MCP server

Any AI agent reads what a published Intromi business card shows its visitors, with no sign-in.

Hosted MCP server `https://intromi.app/api/v1/mcpa/cards/01a129d2-7f23-7ba9-b137-8ce776b2023f/mcp`, listed in the official MCP registry as `app.intromi/public-card`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **getAvailableSlots** (`tools.public_card_getavailableslots.get`): The meeting times the owner offers now (six at most, in the owner zone), the same as the chat button shows. available false means no meetings now: offer to leave details instead.
- **getBusinessBrandDesign** (`tools.public_card_getbusinessbranddesign.get`): How the business looks: the card's theme, brand colour, photo shape, logo and cover, and the published website's theme and colours. It takes no arguments. Images are paths, not pictures.
- **getBusinessDetails_public** (`tools.public_card_getbusinessdetails_public.get`): What the business is and where it is, as its public card says: name, role, about, website, addresses and questions. It takes no arguments. Not for phone or email: use getOwnerContactInfo.
- **getCard** (`tools.public_card_getcard.get`): The business profile this chat belongs to: name, role, about, contact rows, links and questions. Use it to answer who the business is. It takes no arguments. Not for page or website content.
- **getEvents** (`tools.public_card_getevents.get`): The events on the owner's published pages, by day and time (Israel time), from today on unless includePast. Use getEventById for one event and its card. An empty list means none.
- **getIntromiPages** (`tools.public_card_getintromipages.get`): The owner's published Intromi pages, in the owner's order: title, description, kind and goal. Use getIntromiPageById for what a page says. Pass nextCursor back as cursor for more.
