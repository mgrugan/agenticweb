# AgiLawyer

Trainings, team prices, call slots, the self-check and articles of AgiLawyer, for legal teams.

Hosted MCP server `https://agilawyer.com/mcp`, listed in the official MCP registry as `com.agilawyer/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **AgiLawyer services** (`tools.mcp_list_services.get`): The three service lines (Legal Operations, Legal Technology & AI, Legal Growth) and the areas in each: what the area covers and what the client gets, with the page. Every service is a fixed fee, quoted within one working day; nothing is priced here.
- **AgiLawyer trainings and course dates** (`tools.mcp_list_trainings.get`): Workshops and courses for law firms and in-house legal teams: summary, format and hours, who each is for, what participants take away, and any public dates still to come with the seat price. Every training can be run for one team; team prices are in get_prices. Filters narrow the list; with none, all are listed.
- **AgiLawyer team prices** (`tools.mcp_get_prices.get`): The price of each workshop and course for one team, excluding VAT, in the currency of the client's market, plus seat prices on public dates. The intro workshop, the Radar and every service are quoted, not priced. Ask the client where their organization is invoiced; this server cannot tell from the request.
- **Free times for a call with AgiLawyer** (`tools.mcp_find_call_slots.search`): Free 30-minute slots for an introductory call with the founders, in the next two weeks, refreshed every 10 minutes. To book one, give the person the booking link (prepare_request, what "call"); a one-hour call can be chosen there too.
- **A link to book or request** (`tools.mcp_prepare_request.get`): A link to the right page on agilawyer.com with the choice already made, for the person to send: a call, a training for their team, a seat on a public date, the Radar, a service, or the self-check with their answers. Nothing is booked, ordered or sent through this server: the person opens the link and sends the form themselves. Never put their name, email or other details in the link.
- **The AgiLawyer self-check** (`tools.mcp_self_check.get`): The free self-check of how a law firm or in-house legal team works, on four qualities. Without answers: its 20 questions, each with six answers from 1 (weakest) to 6. Ask the person one question at a time. With all 20 answers: the overall score, a reading per quality, the four priorities with the next step for each, and a link to see it on the site. Nothing is kept.
