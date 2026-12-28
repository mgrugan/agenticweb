# BinderyRoom

Read-only bookbinding spine, signature, material & Kindle/Kobo clear-case insert calculator.

Hosted MCP server `https://binderyroom.com/api/mcp`, listed in the official MCP registry as `com.binderyroom/binderyroom-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Signature plan and paper check** (`tools.binderyroom_tools_plan_book_signatures.get`): Splits a book into signatures for sewing: how many, how many sheets and pages in each, blank pages at the end and sheets to print. With a page size it also names the printer papers that take it at 1:1, or checks one paper.
- **Kindle and Kobo sizes** (`tools.binderyroom_tools_get_ereader_dimensions.get`): Published body size in mm, lockscreen size in pixels, and the template corner radius for clear-case inserts, for eight Kindle and Kobo models. Leave out modelId to get all of them.
- **Binding materials** (`tools.binderyroom_tools_estimate_binding_materials.get`): Minimum bookcloth, bookboard, endpapers and thread for one or more hardcover books of the same size. Take spineBoardMm from calculate_spine_and_boards.
