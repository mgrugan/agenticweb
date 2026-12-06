# Capacidad de red eléctrica España (CNMC)

Spanish grid capacity (CNMC) with monthly changes, plus site and route constraints and permits.

Hosted MCP server `https://mcp.dolmion.com/capacidad`, listed in the official MCP registry as `com.dolmion/capacidad-red`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **ranking_nudos** (`tools.capacidad_red_ranking_nudos.get`): Nudos con mayor capacidad disponible (máximo por barra) en una provincia, de un gestor, o en toda España, según los mapas de capacidad de acceso de la CNMC. Sirve para localizar dónde hay hueco en la red eléctrica (para demanda o para generación) antes de buscar emplazamiento. Con orden='presion', muestra dónde hay más solicitudes pendientes frente a lo disponible. Con orden='cambio', qué nudos han ganado o perdido capacidad desde el mes anterior publicado. Límites del dato: capacidades informativas y NO sumables entre nudos; no incluye centros de transformación ni baja tensión; las solicitude
