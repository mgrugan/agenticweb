# Barcode label sizes and checks

Label size by the number on its box, the longest SKU that scans on it, and UPC check digits.

Hosted MCP server `https://barcodelabels.aislekit.app/agent/mcp`, listed in the official MCP registry as `app.aislekit/barcode-labels`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About AK: PO & Barcode Label Printer** (`tools.barcode_labels_about.get`): What AK: PO & Barcode Label Printer does for a Shopify store, its plans and its links, from the site's own llms.txt.
- **List the site's pages** (`tools.barcode_labels_list_pages.get`): Every public page on barcodelabels.aislekit.app, from its sitemap.
- **Search the site** (`tools.barcode_labels_search.search`): Find the pages of barcodelabels.aislekit.app that answer a question, with a short excerpt of each.
- **Install link** (`tools.barcode_labels_install_link.get`): The Shopify App Store link to install AK: PO & Barcode Label Printer.
- **Find a label by the number on its box** (`tools.barcode_labels_find_label_size.search`): Which label a part number, a printer or a size means: DYMO (30336, 11352, S0722520), Brother DK, Zebra, Rollo and Munbyn rolls, Avery sheets. Answers with its size in inches and millimetres and its other numbers. Leave search out for the whole list.
- **How long a SKU can be on a label** (`tools.barcode_labels_longest_sku.get`): How many characters a SKU can have on a label and still scan, measured for 13 common label sizes on DYMO, Brother, Zebra, Rollo and Munbyn printers and Avery sheets. Give the SKU too and it says whether that one fits.
