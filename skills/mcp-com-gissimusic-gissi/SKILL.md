# Gissi music academy

Gissi music academy: classes, teachers, prices, chords and scales; request a class.

Hosted MCP server `https://gissimusic.com/mcp`, listed in the official MCP registry as `com.gissimusic/gissi`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar en el sitio** (`media.gissi_search.search`): Busca páginas de Gissi por palabras clave en español: clases por instrumento, profes, guías del blog, acordes (por ejemplo «Am7» o «la menor»), escalas, afinaciones por instrumento, ritmos colombianos y servicios para academias. Devuelve id, título y URL; usa fetch con el id para leer la página completa.
- **Encontrar profes** (`media.gissi_find_teachers.search`): Lista los profes de Gissi que enseñan un instrumento, con formato (virtual o a domicilio en Bogotá) e idioma, su perfil y un enlace de WhatsApp para pedir la clase. Sin filtros devuelve todos.
- **Datos de la escuela** (`media.gissi_school_info.get`): Datos clave de Gissi: qué es, instrumentos, edades, formatos, cómo se eligen los profes, servicios para academias, herramientas gratis, contacto y por dónde empezar.
- **Enlace de WhatsApp** (`media.gissi_whatsapp_link.get`): Crea un enlace de WhatsApp a la escuela con un mensaje listo para que la persona lo envíe (por ejemplo para pedir información o agendar una clase). No envía nada: la persona abre el enlace y decide.
- **Precios** (`media.gissi_get_prices.get`): Precios vigentes de Gissi, los mismos de la página /precios: clase suelta de 30 minutos y plan mensual de 4 clases, preuniversitario de música y musicoterapia. Cada país paga en su propia moneda; indica el país de la persona (código ISO de dos letras, por ejemplo «CO», «MX», «US») para darle su precio. Sin país devuelve el de Colombia.
