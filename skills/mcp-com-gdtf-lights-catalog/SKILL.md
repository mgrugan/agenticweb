# GDTF Stage Studio

Find fixtures, match DMX, download GDTF and generate MVR scenes with per-unit Pan/Tilt inversion.

Hosted MCP server `https://gdtf-lights.com/mcp`, listed in the official MCP registry as `com.gdtf-lights/catalog`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search fixtures** (`search.catalog_search_fixtures.search`): Full-text search in the GDTF Stage Studio library of 10500+ lighting fixtures with GDTF profiles (name, ID, manufacturer, description, parameters). Returns fixture IDs, names, manufacturers, DMX channel counts, page URL and GDTF download URL. Use get_fixture for DMX modes and full details.
- **MVR layouts** (`search.catalog_list_layouts.get`): Placement variants (layout) of the MVR generator: without arguments an overview (id, label, group, short description, parameter count); with layout all its parameters for layout_params (type, default, min, max, allowed values).
- **MVR scene templates** (`search.catalog_list_scene_templates.get`): Third-party scenes for layout "scene_template" (template = id) with title, size and credit to give the author. Empty with enabled false when the server has them switched off.
- **MVR program profiles** (`search.catalog_list_visualizers.get`): Program profiles for the visualizer argument (e.g. grandma3, capture, depence, wysiwyg) with the MVR version each writes; default generic.
