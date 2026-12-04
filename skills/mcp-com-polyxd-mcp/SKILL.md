# Polyxd

Write Polyxd UI documents, check them, and show them as real screens in any design-system pack.

Hosted MCP server `https://mcp.polyxd.com/mcp`, listed in the official MCP registry as `com.polyxd/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Polyxd guide** (`tools.mcp_polyxd_guide.get`): Returns the instructions for writing a Polyxd UI document: the document shape, the rules for generated screens, bindings, actions, every component with its props, and the patterns. Call this once before writing your first document.
- **List Polyxd packs** (`tools.mcp_polyxd_packs.get`): Lists the design-system packs polyxd_show can draw a screen in: published design systems (Material 3, Carbon, GOV.UK and others) and original templates. The same document looks native in each.
- **List Polyxd components** (`tools.mcp_polyxd_components.get`): Lists the semantic components a Polyxd document can use, with a one-line summary each. Pass "name" for one component's full definition: every prop and its type, which are required, when to use it and when not to, and how it renders.
- **Search the Polyxd docs** (`tools.mcp_polyxd_docs.get`): Searches the polyxd.com docs, as of this server's version: installing and using the React and Web Components renderers, the spec, the verifier and its CLI, the runtime, the generation server, design systems and packs, Design Directions, analytics events, Studio, the MCP server and the roadmap. Pass "query" for the sections that best match, "page" for one whole page, or nothing for the list of pages. Cite the URLs it returns. For writing a document, use polyxd_guide.
