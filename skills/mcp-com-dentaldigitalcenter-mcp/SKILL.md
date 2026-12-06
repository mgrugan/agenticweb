# Dental Digital Center (Buenos Aires)

Read-only info for a Buenos Aires dental clinic: treatments, reference prices, hours and booking.

Hosted MCP server `https://dentaldigitalcenter.com/mcp`, listed in the official MCP registry as `com.dentaldigitalcenter/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Clinic information** (`tools.mcp_get_clinic_info.get`): Address, opening hours, phone/WhatsApp, how to get there, technology used and the professional team of Dental Digital Center (dental clinic in Buenos Aires, Argentina). Content in Spanish.
- **List treatments** (`tools.mcp_list_treatments.get`): Lists every dental treatment offered (implants, smile design, veneers, prosthetics, endodontics, whitening, etc.) with a one-line summary and its "from" reference price in ARS.
- **Reference price list** (`tools.mcp_get_prices.get`): Full list of "from" reference prices in Argentine pesos (ARS) with installment options and the mandatory disclaimer (values are references subject to clinical evaluation, not a quote). Includes the date the prices were last updated.
- **Frequently asked questions** (`tools.mcp_get_faq.get`): Frequently asked questions about digital dentistry at the clinic (intraoral scanner, 3D printing, payment, diagnosis). Optional topic filter.
- **How to book an appointment** (`tools.mcp_how_to_book.get`): How a patient can request an appointment: WhatsApp link, phone and contact page. This server cannot create bookings itself.
