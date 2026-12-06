# asn1click (Beta)

Decode, encode, generate and debug ETSI V2X / C-ITS messages (CAM, DENM, CPM...) and ASN.1 schemas.

Hosted MCP server `https://mcp.asn1click.com/mcp`, listed in the official MCP registry as `com.asn1click/asn1click`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List ASN.1 modules** (`tools.asn1click_list_modules.get`): Table of the public ASN.1 modules: moduleId (e.g. _cam_v2_3, _cdd_v4_1), the ASN.1 module name and its OID (dotted, e.g. 0.4.0.5.1.103900.2.3), what it is (with the standard) and how many elements (types) it defines. Use a moduleId in element refs ("_cam_v2_3:CAM") and in get_element / search_elements. Show the table when the user asks which modules exist or what a moduleId or OID is.
- **List messages** (`tools.asn1click_list_messages.get`): Table of the built-in V2X messages (e.g. _Cam_v2_3, _Denm_v2_2): each one = a module's root element with its header fixups (protocolVersion / messageId) already set. Columns: message (its ref), version (how people name it: say this to the user, not the id), type, element ref (module:Element, the raw element without fixups), header (messageId v protocolVersion, e.g. 2v2) and which default it is (of the type, e.g. CAM; of auto-detect). A message is its module with a capital (message _Cpm_v1_1, module _cpm_v1_1).
- **List message versions** (`tools.asn1click_list_message_versions.get`): Table of the available versions of each V2X message type, grouped by header identity (messageId v protocolVersion, e.g. 1v2 = DENM with protocolVersion 2): every message that carries that header, how people name that version, and which one is the default that convert/read/diagnose use when no ref is given. Use it when the user asks which versions exist, or why a payload was read with a given version; to use another version pass its ref. The MCP is anonymous: it shows the public defaults; a logged-in user can choose their own on the web.
- **Search ASN.1 elements** (`tools.asn1click_search_elements.search`): Finds ASN.1 elements (types) whose name contains the query (case-insensitive), across all public modules or within one. Returns name, ASN.1 kind and moduleId (max 50). Use it when you don't know where a type lives.
