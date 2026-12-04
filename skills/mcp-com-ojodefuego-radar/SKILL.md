# Ojo de Fuego · Radar de oposiciones de bombero

Firefighter (bombero/SPEIS) public job calls in Spain: open calls, deadlines and official documents.

Hosted MCP server `https://ojodefuego.com/mcp`, listed in the official MCP registry as `com.ojodefuego/radar`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar convocatorias de bombero** (`tools.radar_buscar_convocatorias.get`): Busca oposiciones de bombero/SPEIS en España (acceso libre). Filtra por texto (ciudad, provincia, organismo), comunidad autónoma y plazo abierto. Por defecto excluye las ya terminadas. Devuelve id, estado, plazas, plazo y enlace a la ficha.
- **Plazos de solicitud abiertos** (`tools.radar_plazos_abiertos.get`): Convocatorias de bombero con el plazo de solicitudes abierto hoy (por fecha límite) y las que esperan el anuncio del BOE para abrirlo.
- **Plazas aprobadas sin convocar** (`tools.radar_lo_que_viene.get`): Ofertas de empleo público (OEP) con plazas de bombero aprobadas y aún sin convocar, con su boletín y caducidad. Sirve para saber dónde habrá oposiciones próximamente.
