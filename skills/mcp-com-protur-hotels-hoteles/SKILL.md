# Protur Hotels

Official Protur Hotels MCP: hotel info, live availability and prices in Mallorca and Almería.

Hosted MCP server `https://chatbot.protur-hotels.com/mcp`, listed in the official MCP registry as `com.protur-hotels/hoteles`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Listar hoteles** (`travel.hoteles_listar_hoteles.get`): Lista los hoteles de Protur Hotels a los que tienes acceso, con su identificador (slug).
- **Buscar en la información de los hoteles** (`travel.hoteles_buscar.get`): Busca un texto en las preguntas y respuestas confirmadas. Con hotel, solo en ese; sin hotel, en todos los que tengas asignados (los resultados indican el hotel).
- **Información común de la cadena** (`travel.hoteles_info_cadena.get`): Políticas y datos comunes a todos los hoteles de Protur (propinas, mascotas, idiomas, etc.). Un dato propio de un hotel prevalece sobre este.
