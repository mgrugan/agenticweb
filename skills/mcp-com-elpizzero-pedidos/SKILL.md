# elpizzero · restaurant menus and orders

Find Spanish restaurants on elpizzero open right now, read menus, prepare order and sign-up links.

Hosted MCP server `https://elpizzero.com/mcp/`, listed in the official MCP registry as `com.elpizzero/pedidos`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar restaurantes** (`places.pedidos_buscar_restaurantes.get`): Busca restaurantes que tienen su carta y sus pedidos online con elpizzero (sobre todo en España). Filtra por texto (nombre o tipo de cocina, p. ej. «pizzería», «kebab») y por ciudad. Cada resultado dice si está ABIERTO AHORA (abierto_ahora, con cierra_a o proxima_apertura) y si puede recibir un pedido online en este momento (se_puede_pedir_online_ahora). Es el estado real del local en este instante: su horario, los días especiales y si hoy ha abierto o cerrado a mano. Si no coincide con el horario que dé un buscador o un mapa, vale este. Si pedidos_online es false puede ser una pausa (por ejem
