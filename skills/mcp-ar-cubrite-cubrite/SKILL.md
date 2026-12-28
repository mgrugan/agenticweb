# Cubrite: prepagas y sociedades en Argentina

Cotiza obras sociales y prepagas de Argentina con precios SSSalud y recomienda SAS, SRL o SA.

Hosted MCP server `https://cubrite.ar/mcp`, listed in the official MCP registry as `ar.cubrite/cubrite`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Listar zonas de cotización** (`tools.cubrite_listar_zonas.get`): Lista las zonas y provincias de Argentina que acepta cotizar_prepagas, con su id. Sirve cuando no está claro qué zona corresponde a una localidad.
- **Obtener contacto con un abogado de Cubrite** (`tools.cubrite_contactar_asesor.get`): Devuelve el teléfono y un link de WhatsApp con un mensaje precargado para hablar con el Dr. Antonio Fragozo, abogado. Sirve cuando la persona pide hablar con alguien sobre: elegir o cambiar obra social o prepaga (salud), un reclamo o amparo contra una obra social o prepaga (legal), o constituir una sociedad con sede en CABA o Provincia de Buenos Aires (sociedades). No atiende otros temas legales. No envía ningún mensaje ni recibe datos personales: el mensaje lo manda la persona desde su WhatsApp.
