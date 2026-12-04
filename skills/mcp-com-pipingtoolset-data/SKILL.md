# Piping Toolset Engineering Data

Engineering code-table data with citations: standard, edition, table, row and column.

Hosted MCP server `https://pipingtoolset.com/mcp`, listed in the official MCP registry as `com.pipingtoolset/data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a code dataset** (`developer.data_find_dataset.search`): Search the engineering code-table datasets by keyword (standard, table, quantity, material). Returns up to 10 matches, each with its id, title, standard, edition and table, whether lookups return a value or a pointer (table, row and column only), and the tier at which values are returned.
- **SKEY and PCF mapping** (`developer.data_get_skey_map.get`): Return the Isogen-style SKEY vocabulary Piping Toolset uses (component prefixes, end-condition suffixes, fitting and support keys) with scope 'isogen', or the PCF record set, substitutions and default SKEYs that import cleanly into CAESAR II with scope 'caesar-safe'. `component` narrows the result to one group, e.g. 'valve_prefix' or 'safe_substitutions'.
- **Worked example for a skill** (`developer.data_get_fixture_example.get`): Return one worked example case for a Piping Toolset plugin skill: the inputs, the expected outputs and the pass/fail status from the hand-checked calculation fixtures, with case names removed. `case` selects among the skill's cases (0-based; the result gives the count).
- **Check the connection** (`developer.data_verify_connector.get`): Report whether the caller is signed in, the caller's tier, how many datasets return values at that tier, and the remaining daily lookups when the server tracks them. Returns no email, name or account id.
