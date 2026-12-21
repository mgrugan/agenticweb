# Faceabot CSV tools

Validate CSV, convert CSV to JSON, JSON to CSV, or CSV to SQL (SQLite, PostgreSQL, MySQL). Free.

Hosted MCP server `https://faceabot.com/tools-mcp/csv`, listed in the official MCP registry as `com.faceabot/csv`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Inspect and validate CSV** (`tools.csv_csv_inspect.get`): Checks a CSV text and describes it: detected delimiter, header, number of rows, each column with its inferred type (integer, number, boolean, date, datetime, text), empty cells and examples; lists structural errors with their exact line number (rows with too many or too few fields, unclosed quotes). Use when: you must check a CSV before importing or converting it, or find why it does not load. Example: {"text":"name,age\nAda,36\nAlan,41"}
- **Convert CSV to JSON** (`tools.csv_csv_to_json.get`): Converts CSV to JSON: an array of objects keyed by the header (or arrays of values), with numbers, booleans and empty cells (null) typed automatically. Handles quoted fields, line breaks inside quotes, semicolon CSV with decimal commas. Use when: you need CSV data as JSON. Example: {"text":"name,age\nAda,36","types":true}
- **Convert JSON to CSV** (`tools.csv_json_to_csv.get`): Converts a JSON array of objects (or of arrays) to CSV: columns are the union of all keys in order of first appearance, nested objects are flattened with dotted names (address.city), lists are written as JSON, fields are quoted only when needed (RFC 4180). Use when: you need JSON data as a CSV file or spreadsheet. Example: {"text":"[{\"name\":\"Ada\",\"age\":36}]"}
- **Convert CSV to SQL (CREATE TABLE + INSERT)** (`tools.csv_csv_to_sql.get`): Turns a CSV into SQL ready to run to import it into a database: CREATE TABLE with column types inferred from the data, then INSERT statements in batches inside one transaction, with correct quoting and escaping for SQLite, PostgreSQL or MySQL/MariaDB. Also gives the bulk-load command (sqlite3 .import, PostgreSQL COPY, MySQL LOAD DATA) for large files. It writes the SQL; it does not connect to your database. Use when: you must import a CSV file into a database table. Example: {"text":"id,name,price\n1,Tea,2.50","table":"products","dialect":"postgresql"}
