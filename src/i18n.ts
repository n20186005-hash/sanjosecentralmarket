// Centralized i18n: locales, URL helpers, and the full es/en string dictionary.
// Chrome strings, homepage prose and legal prose live here; language-neutral NAP lives in src/data/site.ts.
export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const DEFAULT_LOCALE: Locale = 'es';

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

// `base` is the path without locale prefix and without trailing slash ('' = home).
export function localizedPath(base: string, locale: Locale): string {
  const prefix = locale === DEFAULT_LOCALE ? '' : '/' + locale;
  if (!base) return prefix ? prefix + '/' : '/';
  return prefix + '/' + base + '/';
}

// hreflang alternates for <head>: one per locale plus x-default (points to default locale).
export function hreflangAlternates(base: string, site: URL): { hreflang: string; href: string }[] {
  const out: { hreflang: string; href: string }[] = [];
  for (const l of locales) out.push({ hreflang: l, href: new URL(localizedPath(base, l), site).toString() });
  out.push({ hreflang: 'x-default', href: new URL(localizedPath(base, DEFAULT_LOCALE), site).toString() });
  return out;
}

type Dict = (typeof ui)['es'];
export const ui = {
  "es": {
    "htmlLang": "es-CR",
    "ogLocale": "es_CR",
    "siteName": "Guía del Mercado Central de San José",
    "nav": {
      "historia": "Historia",
      "historias": "Tradiciones",
      "visita": "Planifique",
      "comer": "Dónde comer",
      "servicios": "Servicios",
      "llegar": "Cómo llegar",
      "faq": "FAQ"
    },
    "langSwitch": {
      "to": "EN",
      "label": "English"
    },
    "footer": {
      "disclaimer1": "Guía independiente para visitantes; no es la administración del mercado ni un sitio oficial de la Municipalidad de San José o del Instituto Costarricense de Turismo.",
      "disclaimer2": "La historia y la ubicación se contrastan con Visit Costa Rica y la Universidad de Costa Rica. Los horarios de fuentes distintas se identifican con sus límites y fecha de consulta.",
      "imageRightsPrefix": "Derechos de imagen: las fotografías pertenecen a sus autores originales y se utilizan conforme a las licencias indicadas en ",
      "imageRightsPage": "créditos fotográficos",
      "imageRightsSuffix": ".",
      "legalLinks": {
        "privacidad": "Privacidad",
        "terminos": "Términos",
        "cookies": "Configurar cookies"
      },
      "copyright": "© 2026 Guía del Mercado Central de San José. Todos los derechos reservados sobre el diseño y contenido original.",
      "nonofficial": "Guía no oficial. Verifique horarios y condiciones con fuentes oficiales antes de desplazarse."
    },
    "cookieAlways": "Siempre activas",
    "cookieOn": "Activadas",
    "cookieOff": "Desactivado",
    "home": {
      "hero": {
        "eyebrow": "San José · Costa Rica",
        "h1a": "Mercado Central",
        "h1b": "de San José",
        "subtitle": "Guía independiente del Mercado Central de San José, Costa Rica: compare horarios y domingos, ubique las entradas entre calles 6 y 8 y planifique comida, compras y un paseo por el centro.",
        "pills": [
          "Fundado en 1880",
          "Patrimonio cultural",
          "★4.4 ·31,612 Google Maps ·23Oct2026"
        ]
      },
      "marketStrip": "CAFÉ · CASADOS · OLLA DE CARNE · ESPECIAS · HIERBAS · CUERO · ARTESANÍA · SORBETERAS · VIDA DE BARRIO",
      "facts": [
        {
          "eyebrow": "Costos",
          "b": "Compras y servicios",
          "muted": "Confirme precios"
        },
        {
          "eyebrow": "Maps ·23Oct2026",
          "b": "L–S09–18",
          "muted": "Domingo cerrado; fuentes discrepan"
        },
        {
          "eyebrow": "Visita sugerida",
          "b": "60–90 minutos",
          "muted": "Vuelta corta y comida"
        },
        {
          "eyebrow": "Ubicación",
          "b": "Merced",
          "muted": "Centro de San José"
        }
      ],
      "historia": {
        "eyebrow": "Patrimonio cotidiano",
        "h2": "Un mercado que también cuenta la historia de San José",
        "ps": [
          "La Universidad de Costa Rica sitúa la fundación del Mercado Central en 1880 y su declaración como Patrimonio Cultural Arquitectónico en 1995. Su artículo de 2023 describe la relación entre comercio, alimentación y vida social en la capital.",
          "Visit Costa Rica explica la transición de los antiguos días de mercado hacia la Nueva Plaza. Hoy, la visita permite acercarse a productos y cocinas de distintos puestos, sin que todos ofrezcan el mismo menú u horario."
        ],
        "quote": "Recorra un mercado de trabajo: deje paso, pregunte antes de fotografiar personas y acuerde precios antes de comprar.",
        "sourceLabel": "Fuente municipal ↗",
        "imgAlt": "Pasillo interior del Mercado Central de San José"
      },
      "gallery": {
        "eyebrow": "Galería",
        "h2": "Colores, aromas y pasillos",
        "credit": "Fotografías reales con licencia abierta. Autorías y licencias completas en “Créditos fotográficos”.",
        "imgs": [
          {
            "src": "/images/mercado-central-san-jose-especias.jpg",
            "alt": "Especias a la venta en el Mercado Central de San José"
          },
          {
            "src": "/images/mercado-central-san-jose-verduleria.jpg",
            "alt": "Puesto de frutas y verduras en el Mercado Central de San José"
          },
          {
            "src": "/images/mercado-central-san-jose-entrada-historica.jpg",
            "alt": "Entrada histórica del Mercado Central de San José"
          }
        ]
      },
      "visita": {
        "eyebrow": "Planifique su visita",
        "h2": "Lo esencial antes de entrar",
        "cards": [
          {
            "h3": "🎟 Entrada / costos",
            "p": "El mercado es un espacio de comercio, no un paquete turístico. Las fuentes consultadas no establecen una tarifa general de entrada vigente. Compras, comidas, guías y transportes se pagan según el servicio; un anuncio de excursión no es un boleto del mercado. Consulte condiciones antes de contratar."
          },
          {
            "h3": "🕘 Cuándo ir",
            "p": "Para recorrer pasillos y comer, pruebe de lunes a sábado a media mañana o antes del mediodía. Así llega dentro del tramo en que coinciden los horarios publicados. Si va por un plato concreto, confirme con el puesto cuándo empieza a servirlo."
          },
          {
            "h3": "🚗 Estacionamiento",
            "p": "Si necesita baños, una ruta accesible, estacionamiento o una forma de pago concreta, confirme directamente antes de desplazarse. Esta guía no certifica la disponibilidad de esas instalaciones."
          }
        ]
      },
      "comer": {
        "eyebrow": "Sabores del mercado",
        "h2": "Qué comer y beber alrededor de los pasillos",
        "cards": [
          {
            "h3": "Sodas tradicionales",
            "p": "En una soda, busque un casado si quiere un plato con arroz, frijoles y acompañamientos. Si prefiere una sopa, pregunte por la olla de carne, un caldo con carne de res y verduras. Consulte qué incluye el plato del día y su precio antes de pedir."
          },
          {
            "h3": "Café y refrescos",
            "p": "Una taza de café costarricense o un fresco de fruta funciona bien como pausa entre pasillos. Pregunte si hay café chorreado, filtrado por una bolsa de tela, o por la fruta que tienen para los frescos del día."
          },
          {
            "h3": "Helado de sorbetera",
            "p": "El helado tradicional de sorbetera del mercado se prepara con lácteos y especias como canela, clavo y nuez moscada. Si evita los lácteos, pregunte por los ingredientes antes de pedir."
          }
        ],
        "note": "Son sugerencias de visita, no una reserva ni un menú confirmado. Verifique disponibilidad, ingredientes y precios con cada local."
      },
      "historias": {
        "eyebrow": "Cultura viva",
        "h2": "Historias y saberes que habitan los pasillos",
        "intro": "Las fuentes de la UCR y Visit Costa Rica describen un lugar de intercambio comercial y cultural. Estas son claves para observarlo, no promesas sobre un puesto concreto.",
        "cards": [
          {
            "kind": "Cultura alimentaria",
            "h3": "Sodas y comida cotidiana",
            "p": "La UCR documenta sodas y cafeterías con menús tradicionales. Pregunte por el plato del día, ingredientes y precio antes de pedir; no todos los puestos sirven lo mismo."
          },
          {
            "kind": "Comercio",
            "h3": "Café, hierbas y condimentos",
            "p": "La nota universitaria menciona tostadoras de café, plantas y condimentos. Confirme el contenido y las condiciones de compra; la tradición herbolaria no acredita efectos medicinales."
          },
          {
            "kind": "Historia",
            "h3": "Un mercado desde 1880",
            "p": "La fundación de 1880 conecta el mercado con la consolidación del comercio en San José. El edificio ha tenido transformaciones; una fotografía histórica no describe el estado actual de todas sus entradas."
          },
          {
            "kind": "Patrimonio",
            "h3": "Arquitectura y uso diario",
            "p": "La UCR registra daños por el terremoto de 1888 y posteriores remodelaciones. Observe la arquitectura junto a la actividad comercial, respetando espacios de trabajo."
          },
          {
            "kind": "Visita",
            "h3": "Pasillos y orientación",
            "p": "Acuerde un punto de encuentro y recuerde la puerta utilizada. Los pasillos pueden ser estrechos; deje tiempo y espacio para otros compradores."
          },
          {
            "kind": "Compras",
            "h3": "Confirmar antes de llevar",
            "p": "Pregunte por el precio total, el medio de pago y el embalaje. Si viaja al exterior, revise las normas de su destino para alimentos, semillas y plantas."
          }
        ],
        "note": "La historia y la ubicación se contrastan con Visit Costa Rica y la Universidad de Costa Rica. Los horarios de fuentes distintas se identifican con sus límites y fecha de consulta."
      },
      "llegar": {
        "eyebrow": "Cómo llegar",
        "h2": "En el centro, entre avenidas y calles históricas",
        "routes": [
          {
            "h3": "A pie",
            "p": "Desde Plaza de la Cultura o el Teatro Nacional, camine hacia el oeste por el centro peatonal. El mercado se encuentra en el distrito Merced, entre calles 6 y 8."
          },
          {
            "h3": "Autobús",
            "p": "Numerosas rutas urbanas y terminales se concentran en el centro de San José. Como los recorridos cambian, confirme la parada más conveniente según su punto de origen el mismo día del viaje."
          },
          {
            "h3": "Taxi / aplicación",
            "p": "Use “Mercado Central de San José” como destino y confirme la entrada donde desea bajar. En horas de alta circulación puede ser más rápido terminar el último tramo a pie."
          },
          {
            "h3": "En automóvil",
            "p": "El centro tiene tráfico, calles de sentido único y estacionamiento limitado. Considere un parqueo público de pago y complete el trayecto caminando."
          }
        ],
        "address": "El mercado ocupa la manzana entre avenidas Central (0) y 1, calles 6 y 8, en San José. Referencia de Maps: C. 8, Paso de la Vaca; Plus Code WWM9+R59. El punto del lugar es 9.9345435, -84.0820042; el acceso concreto puede estar en otra puerta del edificio.",
        "phone": "La Municipalidad publica el +506 2547 6381 para la administración del mercado. Llame para confirmar el horario de su visita.",
        "sourceIntro": "Fuente oficial:",
        "sourceMunicipality": "Municipalidad de San José",
        "sourceIct": "Visit Costa Rica ·paseo histórico",
        "mapTitle": "Mapa del Mercado Central de San José"
      },
      "servicios": {
        "eyebrow": "Servicios y comodidades",
        "h2": "Lo que puede necesitar alrededor del mercado",
        "intro": "Si necesita baños, una ruta accesible, estacionamiento o una forma de pago concreta, confirme directamente antes de desplazarse. Esta guía no certifica la disponibilidad de esas instalaciones.",
        "cards": [
          {
            "h3": "Acceso y movilidad",
            "p": "Los pasillos y la actividad comercial pueden dificultar el paso. Consulte la entrada y ruta apropiadas para sus necesidades; no se garantiza un recorrido sin escalones."
          },
          {
            "h3": "Baños",
            "p": "Pregunte a la administración o al local por la ubicación, horario y posible coste. No damos por confirmada una instalación abierta durante toda la jornada."
          },
          {
            "h3": "Estacionamiento",
            "p": "Compruebe un aparcamiento y su tarifa antes de conducir al centro. El mercado no equivale a una reserva de plaza de estacionamiento."
          },
          {
            "h3": "Comer",
            "p": "Pregunte por el horario de cocina y los ingredientes. La apertura del edificio no garantiza que una soda esté sirviendo."
          },
          {
            "h3": "Alojamiento y regreso",
            "p": "Elija el alojamiento según su propio itinerario y confirme cómo volver. No se ha verificado aquí una distancia fija ni un transporte nocturno."
          },
          {
            "h3": "Compras y pagos",
            "p": "Lleve un medio de pago adecuado al puesto y confirme el precio en colones. No se supone que todos acepten tarjeta o moneda extranjera."
          }
        ],
        "notice": "Si necesita baños, una ruta accesible, estacionamiento o una forma de pago concreta, confirme directamente antes de desplazarse. Esta guía no certifica la disponibilidad de esas instalaciones."
      },
      "cerca": {
        "eyebrow": "A pocos minutos",
        "h2": "Otros lugares para sumar al paseo",
        "cards": [
          {
            "h3": "Teatro Nacional de Costa Rica",
            "p": "Uno de los edificios culturales emblemáticos de la capital, junto a Plaza de la Cultura. Cada lugar tiene sus propias condiciones de visita. Revise el recorrido y los horarios por separado."
          },
          {
            "h3": "Museos del Banco Central",
            "p": "El Museo del Oro Precolombino y otras colecciones están bajo Plaza de la Cultura. Cada lugar tiene sus propias condiciones de visita. Revise el recorrido y los horarios por separado."
          },
          {
            "h3": "Catedral Metropolitana",
            "p": "Una parada sencilla para enlazar el mercado con el eje histórico de Parque Central y Avenida Central. Cada lugar tiene sus propias condiciones de visita. Revise el recorrido y los horarios por separado."
          }
        ]
      },
      "faq": {
        "eyebrow": "Preguntas frecuentes",
        "h2": "Antes de visitar"
      },
      "fuentes": {
        "eyebrow": "Fuentes",
        "h2": "Fuentes, fechas y horarios distintos",
        "p": "La historia y la ubicación se contrastan con Visit Costa Rica y la Universidad de Costa Rica. Los horarios de fuentes distintas se identifican con sus límites y fecha de consulta.",
        "note": "La Municipalidad publica lunes a sábado de 07:30 a 19:00 y domingo de 08:00 a 18:00. Visit Costa Rica indica lunes a sábado de 08:00 a 17:00, y Google Maps mostraba lunes a sábado de 09:00 a 18:00 y domingo cerrado el 23 de octubre de 2026. Confirme la apertura con la administración para domingos y feriados, y con el puesto si va a propósito por él.",
        "sourceLabels": {
          "municipality": "Municipalidad de San José — Mercado Central",
          "culture": "Universidad de Costa Rica ·Alimentación y Cultura",
          "ict": "Instituto Costarricense de Turismo — Visit Costa Rica",
          "wikidata": "Wikidata — Q7414518"
        }
      }
    },
    "legal": {
      "privacidad": {
        "eyebrow": "Información legal",
        "h1": "Política de privacidad",
        "updated": "Actualizado: 23 de diciembre de 2026",
        "sections": [
          {
            "h": "Servicios del sitio",
            "p": "La guía sirve páginas y fotografías locales desde Cloudflare. El alojamiento puede procesar direcciones IP, datos de petición y navegador para entregar y proteger el servicio."
          },
          {
            "h": "Google Analytics y su elección",
            "p": "Google Analytics G-HXM22WWPKP sólo se activa con una elección analítica guardada y verificada en mc-sj-cookie-preferences. Puede retirarla desde la configuración de cookies. El rechazo desactiva los nuevos eventos analíticos en esta página de inmediato. Los eventos que Google Analytics ya tenía en cola podrían enviarse, y retirar la elección no borra los datos enviados. Si falla el almacenamiento, una preferencia antigua puede seguir disponible en otras páginas."
          },
          {
            "h": "Medición independiente del alojamiento",
            "p": "Cloudflare puede incorporar su propio beacon de rendimiento, separado de Google Analytics. La elección de GA no controla la medición del alojamiento. La presencia de una etiqueta no prueba que una petición concreta haya enviado métricas con éxito."
          },
          {
            "h": "Mapas, pronóstico y almacenamiento",
            "p": "El mapa de Google incorporado comunica datos de conexión a Google. El enlace de pronóstico abre la web del IMN solo cuando lo selecciona. Esta guía no obtiene datos del pronóstico ni pide acceso al GPS. Las preferencias analíticas usan localStorage."
          },
          {
            "h": "Reservas de afiliados con Viator",
            "p": "Al abrir el enlace de afiliado, su navegador conecta con Viator. El enlace incluye identificadores de referencia que Viator puede usar para atribuir la reserva y calcular una posible comisión para esta guía. Viator puede usar cookies conforme a su propia política. Los datos de reserva y pago se introducen en Viator, que procesa esos datos para la reserva."
          },
          {
            "h": "Servicios externos",
            "p": "Los enlaces municipales, turísticos, universitarios y de fotografías tienen sus propias condiciones. Las imágenes se sirven desde esta web; abrir una fuente externa genera una conexión con ella."
          }
        ]
      },
      "terminos": {
        "eyebrow": "Información legal",
        "h1": "Términos de servicio",
        "updated": "Actualizado: 23 de octubre de 2026",
        "sections": [
          {
            "h": "Guía independiente",
            "p": "Guía independiente para visitantes; no es la administración del mercado ni un sitio oficial de la Municipalidad de San José o del Instituto Costarricense de Turismo."
          },
          {
            "h": "Horarios y servicios",
            "p": "Google Maps mostraba lunes–sábado 09:00–18:00 y domingo cerrado el 23 de octubre de 2026. Visit Costa Rica publica lunes–sábado 08:00–17:00. El texto indexado de la página municipal indica lunes–sábado 07:30–19:00 y domingo 08:00–18:00, pero su vigencia no pudo confirmarse. Las fuentes discrepan: confirme con la administración antes de salir, especialmente domingos y feriados. Cada puesto puede tener un horario distinto."
          },
          {
            "h": "Reservas y precios",
            "p": "El mercado es un espacio de comercio, no un paquete turístico. Las fuentes consultadas no establecen una tarifa general de entrada vigente. Compras, comidas, guías y transportes se pagan según el servicio; un anuncio de excursión no es un boleto del mercado. Consulte condiciones antes de contratar."
          },
          {
            "h": "Fotografías",
            "p": "Las tres fotos grandes se han reducido y recomprimido para esta web; las otras conservan los bytes del archivo de Commons. Puede haber recorte visual por CSS. Las versiones CC BY-SA conservan su licencia."
          }
        ]
      },
      "cookies": {
        "eyebrow": "Privacidad",
        "h1": "Configuración de cookies",
        "updated": "Actualizado: 23 de diciembre de 2026",
        "intro": "Esta elección solo controla Google Analytics. Consulte la política de privacidad para informarse sobre Google Maps, la medición independiente del alojamiento y los servicios externos que abra, como Viator.",
        "rows": [
          {
            "key": "necessary",
            "always": true,
            "title": "Cookies necesarias",
            "desc": "La elección analítica se guarda en este navegador; no es una autorización para otros servicios."
          },
          {
            "key": "analytics",
            "always": false,
            "title": "Google Analytics",
            "desc": "Recopila información de uso para ayudarnos a comprender el tráfico del sitio. No se carga hasta que usted lo permite."
          }
        ],
        "saveLabel": "Guardar preferencias",
        "rejectLabel": "Rechazar opcionales",
        "savedMsg": "Elección guardada y aplicada en esta página.",
        "rejectedMsg": "Se rechazaron las cookies opcionales.",
        "failedMsg": "No se pudo guardar la autorización. Google Analytics permanece desactivado en esta página.",
        "sharedMsg": "No se pudo verificar el almacenamiento: Google Analytics está desactivado en esta página, pero otra página podría conservar una autorización anterior. Revise el almacenamiento del navegador."
      },
      "creditos": {
        "eyebrow": "Transparencia",
        "h1": "Créditos fotográficos",
        "intro": "Fotografías del Mercado Central de San José. Cada enlace identifica el archivo de origen, su autor y licencia, revisados el 23 de octubre de 2026. No se implica aval de los fotógrafos.",
        "items": [
          {
            "strong": "Fachada, 2024",
            "rest": " — Pequeño mar — CC BY-SA 4.0 — Wikimedia Commons.",
            "source": "https://commons.wikimedia.org/wiki/File:Mercado_Central_de_San_Jos%C3%A9%2C_Costa_Rica.jpg",
            "licence": "CC BY-SA 4.0",
            "licenceURL": "https://creativecommons.org/licenses/by-sa/4.0/"
          },
          {
            "strong": "Pasillo interior",
            "rest": " — Eric T Gunther — CC BY-SA 3.0 — Wikimedia Commons.",
            "source": "https://commons.wikimedia.org/wiki/File:Mercado_Central_San_Jose_Costa_Rica.JPG",
            "licence": "CC BY-SA 3.0",
            "licenceURL": "https://creativecommons.org/licenses/by-sa/3.0/"
          },
          {
            "strong": "Especias",
            "rest": " — Eric T Gunther — CC BY-SA 3.0 — Wikimedia Commons.",
            "source": "https://commons.wikimedia.org/wiki/File:Spice_in_Mercado_Central_San_Jose.JPG",
            "licence": "CC BY-SA 3.0",
            "licenceURL": "https://creativecommons.org/licenses/by-sa/3.0/"
          },
          {
            "strong": "Verdulería",
            "rest": " — Aleat88 — CC BY-SA 4.0 — Wikimedia Commons.",
            "source": "https://commons.wikimedia.org/wiki/File:Verduleria_mercado_central_SJO.jpg",
            "licence": "CC BY-SA 4.0",
            "licenceURL": "https://creativecommons.org/licenses/by-sa/4.0/"
          },
          {
            "strong": "Entrada histórica",
            "rest": " — Puroticorico — CC BY 2.0 — Wikimedia Commons.",
            "source": "https://commons.wikimedia.org/wiki/File:San_Jose_Central_Market1.jpg",
            "licence": "CC BY 2.0",
            "licenceURL": "https://creativecommons.org/licenses/by/2.0/"
          },
          {
            "strong": "Condimentos",
            "rest": " — Aleat88 — CC BY-SA 4.0 — Wikimedia Commons.",
            "source": "https://commons.wikimedia.org/wiki/File:Condimentos_del_mercado.jpg",
            "licence": "CC BY-SA 4.0",
            "licenceURL": "https://creativecommons.org/licenses/by-sa/4.0/"
          }
        ],
        "note": "Los derechos de autor permanecen con sus respectivos titulares. El uso de las imágenes no implica patrocinio, relación institucional ni aval de los fotógrafos o de Wikimedia Commons.",
        "modifications": "Las tres fotos grandes se han reducido y recomprimido para esta web; las otras conservan los bytes del archivo de Commons. Puede haber recorte visual por CSS. Las versiones CC BY-SA conservan su licencia."
      },
      "notFound": {
        "eyebrow": "404",
        "h1": "Página no encontrada",
        "p": "La dirección solicitada no existe o cambió.",
        "backLabel": "Volver a la guía"
      }
    }
  },
  "en": {
    "htmlLang": "en-CR",
    "ogLocale": "en_US",
    "siteName": "Guide to the Central Market of San José",
    "nav": {
      "historia": "History",
      "historias": "Traditions",
      "visita": "Plan",
      "comer": "Where to eat",
      "servicios": "Services",
      "llegar": "Getting here",
      "faq": "FAQ"
    },
    "langSwitch": {
      "to": "ES",
      "label": "Español"
    },
    "footer": {
      "disclaimer1": "Independent visitor guide; not the market administration or an official website of the Municipality of San José or the Costa Rican Tourism Institute.",
      "disclaimer2": "History and location are checked against Visit Costa Rica and the University of Costa Rica. Information from different opening-hour sources is identified with its limitations and check date.",
      "imageRightsPrefix": "Image rights: photographs belong to their original authors and are used under the licenses indicated on the ",
      "imageRightsPage": "photo credits",
      "imageRightsSuffix": " page.",
      "legalLinks": {
        "privacidad": "Privacy",
        "terminos": "Terms",
        "cookies": "Cookie settings"
      },
      "copyright": "© 2026 Guide to the Central Market of San José. All rights reserved on the original design and content.",
      "nonofficial": "Unofficial guide. Verify schedules and conditions with official sources before traveling."
    },
    "cookieAlways": "Always on",
    "cookieOn": "Enabled",
    "cookieOff": "Disabled",
    "home": {
      "hero": {
        "eyebrow": "San José · Costa Rica",
        "h1a": "Central Market",
        "h1b": "of San José",
        "subtitle": "Independent guide to San José Central Market, Costa Rica: compare opening hours and Sunday information, locate entrances between streets 6 and 8, and plan food, shopping and a downtown walk.",
        "pills": [
          "Founded in 1880",
          "Cultural heritage",
          "★4.4 ·31,612 Google Maps ·23Oct2026"
        ]
      },
      "marketStrip": "COFFEE · CASADOS · OLLA DE CARNE · SPICES · HERBS · LEATHER · HANDICRAFTS · SORBET · NEIGHBORHOOD LIFE",
      "facts": [
        {
          "eyebrow": "Costs",
          "b": "Purchases and services",
          "muted": "Confirm prices"
        },
        {
          "eyebrow": "Maps ·23Oct2026",
          "b": "Mon–Sat09–18",
          "muted": "Sunday closed; sources disagree"
        },
        {
          "eyebrow": "Suggested visit",
          "b": "60–90 minutes",
          "muted": "Short loop and a meal"
        },
        {
          "eyebrow": "Location",
          "b": "Merced",
          "muted": "Downtown San José"
        }
      ],
      "historia": {
        "eyebrow": "Everyday heritage",
        "h2": "A market that also tells the story of San José",
        "ps": [
          "The University of Costa Rica dates the Central Market’s foundation to 1880 and its designation as Architectural Cultural Heritage to 1995. Its 2023 article describes how trade, food and social life connect in the capital.",
          "Visit Costa Rica traces the move from earlier market days to the Nueva Plaza. Today’s visit offers different stalls and food traditions; it does not mean every stall has the same menu or opening hours."
        ],
        "quote": "This is a working market: leave space for others, ask before photographing people and agree on prices before buying.",
        "sourceLabel": "Municipal source ↗",
        "imgAlt": "Interior aisle of the Central Market of San José"
      },
      "gallery": {
        "eyebrow": "Gallery",
        "h2": "Colors, aromas and aisles",
        "credit": "Real photographs under open licenses. Full authorship and licenses on the “Photo credits” page.",
        "imgs": [
          {
            "src": "/images/mercado-central-san-jose-especias.jpg",
            "alt": "Spices for sale at the Central Market of San José"
          },
          {
            "src": "/images/mercado-central-san-jose-verduleria.jpg",
            "alt": "Fruit and vegetable stall at the Central Market of San José"
          },
          {
            "src": "/images/mercado-central-san-jose-entrada-historica.jpg",
            "alt": "Historic entrance of the Central Market of San José"
          }
        ]
      },
      "visita": {
        "eyebrow": "Plan your visit",
        "h2": "The essentials before you go in",
        "cards": [
          {
            "h3": "🎟 Entry / costs",
            "p": "The market is a place of trade, not a tour package. The consulted sources do not establish a current general admission tariff. Purchases, meals, guides and transport are separate services; an excursion advertisement is not a market entry ticket. Check conditions before booking."
          },
          {
            "h3": "🕘 When to go",
            "p": "For a walk and a meal, try midmorning or before noon on a Monday to Saturday. This falls within the overlap of the published opening times. If you are after a particular dish, ask the stall when it starts serving."
          },
          {
            "h3": "🚗 Parking",
            "p": "If you need toilets, an accessible route, parking or a specific payment method, confirm directly before travelling. This guide does not certify availability of these facilities."
          }
        ]
      },
      "comer": {
        "eyebrow": "Market flavors",
        "h2": "What to eat and drink around the aisles",
        "cards": [
          {
            "h3": "Traditional sodas",
            "p": "At a soda, look for a casado if you want a plate with rice, beans and sides. If you prefer soup, ask about olla de carne, a beef and vegetable soup. Check what comes with the daily plate and its price before ordering."
          },
          {
            "h3": "Coffee and refrescos",
            "p": "A cup of Costa Rican coffee or a fruit fresco makes a good pause between aisles. Ask whether they serve café chorreado, coffee filtered through a cloth bag, or which fruit they have for today’s drink."
          },
          {
            "h3": "Spiced sorbetera ice cream",
            "p": "The market’s traditional sorbetera ice cream contains dairy and spices such as cinnamon, cloves and nutmeg. If you avoid dairy, ask about the ingredients before ordering."
          }
        ],
        "note": "These are visiting suggestions, not a reservation or confirmed menu. Check availability, ingredients and prices with each stall."
      },
      "historias": {
        "eyebrow": "Living culture",
        "h2": "Stories and know-how that live in the aisles",
        "intro": "UCR and Visit Costa Rica describe a place of commercial and cultural exchange. These themes help you explore; they are not promises about a particular stall.",
        "cards": [
          {
            "kind": "Food culture",
            "h3": "Sodas and everyday food",
            "p": "UCR documents sodas and cafés with traditional menus. Ask about the daily dish, ingredients and price before ordering; stalls do not all serve the same food."
          },
          {
            "kind": "Trade",
            "h3": "Coffee, herbs and seasonings",
            "p": "The university article mentions coffee roasters, plants and seasonings. Check contents and purchase conditions; herbal tradition does not establish medicinal effectiveness."
          },
          {
            "kind": "History",
            "h3": "A market since 1880",
            "p": "The foundation connects the market with San José’s growth as a trading centre. The building has changed; an old photograph does not establish the current condition of every entrance."
          },
          {
            "kind": "Heritage",
            "h3": "Architecture in daily use",
            "p": "UCR records earthquake damage in 1888 and later alterations. Observe the architecture alongside commercial activity while respecting working areas."
          },
          {
            "kind": "Visiting",
            "h3": "Aisles and orientation",
            "p": "Agree on a meeting point and remember the entrance you used. Aisles can be narrow; allow time and space for other shoppers."
          },
          {
            "kind": "Shopping",
            "h3": "Check before taking goods away",
            "p": "Ask about the total price, payment method and packaging. For international travel, check your destination’s rules for food, seeds and plants."
          }
        ],
        "note": "History and location are checked against Visit Costa Rica and the University of Costa Rica. Information from different opening-hour sources is identified with its limitations and check date."
      },
      "llegar": {
        "eyebrow": "Getting here",
        "h2": "Downtown, between avenues and historic streets",
        "routes": [
          {
            "h3": "On foot",
            "p": "From Plaza de la Cultura or the National Theater, walk west through the pedestrian center. The market is in the Merced district, between 6th and 8th streets."
          },
          {
            "h3": "Bus",
            "p": "Numerous urban routes and terminals concentrate in downtown San José. Since routes change, confirm the most convenient stop according to your starting point on the day of the trip."
          },
          {
            "h3": "Taxi / app",
            "p": "Use “Mercado Central de San José” as the destination and confirm the entrance where you want to get off. At peak traffic it may be faster to finish the last stretch on foot."
          },
          {
            "h3": "By car",
            "p": "Downtown has traffic, one-way streets and limited parking. Consider a paid public lot and complete the trip on foot."
          }
        ],
        "address": "The market occupies the block between Central Avenue (0) and Avenue 1, streets 6 and 8, San José. Maps reference: C.8, Paso de la Vaca; Plus Code WWM9+R59. The place point is 9.9345435, -84.0820042; your actual entrance may be another door of the building.",
        "phone": "The municipality lists +506 2547 6381 for market administration. Call to confirm the hours for your visit.",
        "sourceIntro": "Official source:",
        "sourceMunicipality": "Municipality of San José",
        "sourceIct": "Visit Costa Rica ·historic walk",
        "mapTitle": "Map of the Central Market of San José"
      },
      "servicios": {
        "eyebrow": "Services and amenities",
        "h2": "What you may need around the market",
        "intro": "If you need toilets, an accessible route, parking or a specific payment method, confirm directly before travelling. This guide does not certify availability of these facilities.",
        "cards": [
          {
            "h3": "Access and mobility",
            "p": "Aisles and trading activity can make movement difficult. Ask about an entrance and route suitable for your needs; a step-free route is not guaranteed."
          },
          {
            "h3": "Toilets",
            "p": "Ask the administration or stall about location, hours and possible fees. An open facility throughout the whole day is not confirmed here."
          },
          {
            "h3": "Parking",
            "p": "Check a car park and its price before driving downtown. Visiting the market does not reserve a parking space."
          },
          {
            "h3": "Food",
            "p": "Ask about kitchen hours and ingredients. An open building does not establish that a soda is serving."
          },
          {
            "h3": "Accommodation and return journey",
            "p": "Choose accommodation around your own itinerary and confirm your return route. No fixed distance or night transport is verified here."
          },
          {
            "h3": "Shopping and payments",
            "p": "Bring a payment method suitable for the stall and confirm the price in colones. Do not assume every stall accepts cards or foreign currency."
          }
        ],
        "notice": "If you need toilets, an accessible route, parking or a specific payment method, confirm directly before travelling. This guide does not certify availability of these facilities."
      },
      "cerca": {
        "eyebrow": "A few minutes away",
        "h2": "Other places to add to the outing",
        "cards": [
          {
            "h3": "National Theater of Costa Rica",
            "p": "One of the capital’s emblematic cultural buildings, next to Plaza de la Cultura. Each attraction has separate visiting conditions. Check your route and their hours independently."
          },
          {
            "h3": "Central Bank Museums",
            "p": "The Pre-Columbian Gold Museum and other collections are beneath Plaza de la Cultura. Each attraction has separate visiting conditions. Check your route and their hours independently."
          },
          {
            "h3": "Metropolitan Cathedral",
            "p": "A simple stop to link the market with the historic axis of Parque Central and Avenida Central. Each attraction has separate visiting conditions. Check your route and their hours independently."
          }
        ]
      },
      "faq": {
        "eyebrow": "Frequently asked questions",
        "h2": "Before you visit"
      },
      "fuentes": {
        "eyebrow": "Sources",
        "h2": "Sources, dates and conflicting hours",
        "p": "History and location are checked against Visit Costa Rica and the University of Costa Rica. Information from different opening-hour sources is identified with its limitations and check date.",
        "note": "The municipality lists Monday to Saturday 07:30–19:00 and Sunday 08:00–18:00. Visit Costa Rica lists Monday to Saturday 08:00–17:00, and Google Maps showed Monday to Saturday 09:00–18:00 and Sunday closed on 23 October 2026. Confirm Sunday or holiday opening with the administration, and check directly with any stall you are making a special trip for.",
        "sourceLabels": {
          "municipality": "Municipality of San José — Central Market",
          "culture": "Universidad de Costa Rica ·Alimentación y Cultura",
          "ict": "Costa Rican Tourism Institute — Visit Costa Rica",
          "wikidata": "Wikidata — Q7414518"
        }
      }
    },
    "legal": {
      "privacidad": {
        "eyebrow": "Legal information",
        "h1": "Privacy policy",
        "updated": "Updated: 23 December 2026",
        "sections": [
          {
            "h": "Site services",
            "p": "This guide serves pages and local photographs through Cloudflare. Hosting may process IP addresses, request and browser data to deliver and protect the service."
          },
          {
            "h": "Google Analytics and your choice",
            "p": "Google Analytics G-HXM22WWPKP is enabled only after a saved choice is verified in mc-sj-cookie-preferences. Withdraw it through cookie settings. Rejection immediately disables new analytics events on this page. Google Analytics may still send events already queued, and withdrawal does not erase data already sent. If storage fails, an old permission may remain available to other pages."
          },
          {
            "h": "Separate hosting measurement",
            "p": "Cloudflare may add its own performance beacon, separate from Google Analytics. The GA choice does not control hosting measurement. A script tag’s presence does not prove that a particular request successfully sent metrics."
          },
          {
            "h": "Maps, forecast and storage",
            "p": "The embedded Google map sends connection information to Google. The forecast link opens the IMN website only when you follow it. This guide does not fetch weather data or ask for GPS access. Analytics choices use localStorage."
          },
          {
            "h": "Viator affiliate bookings",
            "p": "Following the affiliate link connects your browser to Viator. The link carries referral identifiers that Viator may use to attribute a booking and calculate a possible commission for this guide. Viator may use cookies under its own policy. You enter booking and payment details on Viator, which processes them for the booking."
          },
          {
            "h": "External services",
            "p": "Municipal, tourism, university and photographic source links have their own terms. Photographs are served locally; opening an external source connects to that service."
          }
        ]
      },
      "terminos": {
        "eyebrow": "Legal information",
        "h1": "Terms of service",
        "updated": "Updated: 23 October 2026",
        "sections": [
          {
            "h": "Independent guide",
            "p": "Independent visitor guide; not the market administration or an official website of the Municipality of San José or the Costa Rican Tourism Institute."
          },
          {
            "h": "Hours and services",
            "p": "Google Maps listed Monday–Saturday 09:00–18:00 and Sunday closed on 23 October 2026. Visit Costa Rica publishes Monday–Saturday 08:00–17:00. Indexed text from the municipal page gives Monday–Saturday 07:30–19:00 and Sunday 08:00–18:00, but its current applicability could not be confirmed. The sources disagree: check with the administration before travelling, especially on Sundays and holidays. Individual stalls can have different hours."
          },
          {
            "h": "Bookings and prices",
            "p": "The market is a place of trade, not a tour package. The consulted sources do not establish a current general admission tariff. Purchases, meals, guides and transport are separate services; an excursion advertisement is not a market entry ticket. Check conditions before booking."
          },
          {
            "h": "Photographs",
            "p": "The three large photos were resized and recompressed for this website; the others retain the Commons file bytes. CSS may visually crop images. CC BY-SA derivatives retain their source licence."
          }
        ]
      },
      "cookies": {
        "eyebrow": "Privacy",
        "h1": "Cookie settings",
        "updated": "Updated: 23 December 2026",
        "intro": "This choice applies only to Google Analytics. See the privacy policy for information about Google Maps, separate hosting measurement and external services you open, such as Viator.",
        "rows": [
          {
            "key": "necessary",
            "always": true,
            "title": "Necessary cookies",
            "desc": "The analytics choice is stored in this browser; it is not permission for other services."
          },
          {
            "key": "analytics",
            "always": false,
            "title": "Google Analytics",
            "desc": "Collects usage information to help us understand site traffic. It does not load until you allow it."
          }
        ],
        "saveLabel": "Save preferences",
        "rejectLabel": "Reject optional",
        "savedMsg": "Choice saved and applied on this page.",
        "rejectedMsg": "Optional cookies rejected.",
        "failedMsg": "Permission could not be saved. Google Analytics remains disabled on this page.",
        "sharedMsg": "Storage could not be verified: Google Analytics is disabled on this page, but another page may retain an earlier permission. Check browser storage."
      },
      "creditos": {
        "eyebrow": "Transparency",
        "h1": "Photo credits",
        "intro": "Photographs of San José Central Market. Each link identifies the source file, author and licence, checked 23 October 2026. No photographer endorsement is implied.",
        "items": [
          {
            "strong": "Facade, 2024",
            "rest": " — Pequeño mar — CC BY-SA 4.0 — Wikimedia Commons.",
            "source": "https://commons.wikimedia.org/wiki/File:Mercado_Central_de_San_Jos%C3%A9%2C_Costa_Rica.jpg",
            "licence": "CC BY-SA 4.0",
            "licenceURL": "https://creativecommons.org/licenses/by-sa/4.0/"
          },
          {
            "strong": "Interior aisle",
            "rest": " — Eric T Gunther — CC BY-SA 3.0 — Wikimedia Commons.",
            "source": "https://commons.wikimedia.org/wiki/File:Mercado_Central_San_Jose_Costa_Rica.JPG",
            "licence": "CC BY-SA 3.0",
            "licenceURL": "https://creativecommons.org/licenses/by-sa/3.0/"
          },
          {
            "strong": "Spices",
            "rest": " — Eric T Gunther — CC BY-SA 3.0 — Wikimedia Commons.",
            "source": "https://commons.wikimedia.org/wiki/File:Spice_in_Mercado_Central_San_Jose.JPG",
            "licence": "CC BY-SA 3.0",
            "licenceURL": "https://creativecommons.org/licenses/by-sa/3.0/"
          },
          {
            "strong": "Produce stall",
            "rest": " — Aleat88 — CC BY-SA 4.0 — Wikimedia Commons.",
            "source": "https://commons.wikimedia.org/wiki/File:Verduleria_mercado_central_SJO.jpg",
            "licence": "CC BY-SA 4.0",
            "licenceURL": "https://creativecommons.org/licenses/by-sa/4.0/"
          },
          {
            "strong": "Historic entrance",
            "rest": " — Puroticorico — CC BY 2.0 — Wikimedia Commons.",
            "source": "https://commons.wikimedia.org/wiki/File:San_Jose_Central_Market1.jpg",
            "licence": "CC BY 2.0",
            "licenceURL": "https://creativecommons.org/licenses/by/2.0/"
          },
          {
            "strong": "Condiments",
            "rest": " — Aleat88 — CC BY-SA 4.0 — Wikimedia Commons.",
            "source": "https://commons.wikimedia.org/wiki/File:Condimentos_del_mercado.jpg",
            "licence": "CC BY-SA 4.0",
            "licenceURL": "https://creativecommons.org/licenses/by-sa/4.0/"
          }
        ],
        "note": "Copyright remains with their respective holders. The use of the images does not imply sponsorship, institutional relationship or endorsement by the photographers or Wikimedia Commons.",
        "modifications": "The three large photos were resized and recompressed for this website; the others retain the Commons file bytes. CSS may visually crop images. CC BY-SA derivatives retain their source licence."
      },
      "notFound": {
        "eyebrow": "404",
        "h1": "Page not found",
        "p": "The requested address does not exist or changed.",
        "backLabel": "Back to the guide"
      }
    }
  }
} as const;

export function t(locale: Locale) {
  return ui[locale];
}

// A shared localized list drives the visible FAQ and FAQPage JSON-LD.
const marketFaq: Record<Locale, [string, string][]> = {
  "es": [
    [
      "¿Por dónde conviene entrar desde la Plaza de la Cultura?",
      "Siga la Avenida Central al oeste hasta la calle 6 y use una puerta abierta al llegar a la manzana del mercado. El edificio se extiende hasta la calle 8 y la Avenida 1. La chincheta de un mapa identifica el edificio, no qué puertas están abiertas."
    ],
    [
      "¿Abre el Mercado Central los domingos y feriados?",
      "La página municipal indica los domingos de 08:00 a 18:00, pero la ficha de Maps consultada el 23 de octubre de 2026 indicaba cerrado. Antes de desplazarse un domingo o feriado, confirme con la administración en el +506 2547 6381. Si va por un puesto concreto, consulte también su horario."
    ],
    [
      "¿Dónde conviene reencontrarse si el grupo se separa?",
      "Acuerden la calle y avenida de una puerta exterior antes de entrar; pueden guardar el punto en el teléfono. Si el pasillo está lleno o se pierde la referencia, vuelvan a ese punto en vez de buscarse dentro."
    ],
    [
      "¿Hay que reservar o pagar para entrar al mercado?",
      "La visita por cuenta propia es gratuita y no requiere reserva. Pague sólo lo que elija comprar o comer. La reserva del paseo de Viator paga una actividad guiada y no es una entrada del mercado."
    ],
    [
      "¿Qué pido si es mi primera visita y tengo poco tiempo?",
      "Elija una soda con el menú a la vista y pregunte por el casado del día, o haga una sola parada en una sorbetería si sólo quiere probar un postre. Con poco tiempo, evite contar con una mesa y varias compras en la misma vuelta."
    ],
    [
      "¿El helado de sorbetera es un sorbete sin leche?",
      "La preparación tradicional del mercado lleva leche y crema. Si evita los lácteos o tiene una alergia, describa qué ingrediente necesita evitar y confirme con el puesto qué contiene la preparación que le ofrecen."
    ],
    [
      "¿Cuánto cuesta comer y cómo organizo el presupuesto?",
      "No hay un precio único para comer: deciden los puestos y varía según lo que pida. Pregunte el precio en colones, si incluye bebida o acompañamientos y cómo puede pagar. Separe ese gasto de cualquier reserva del paseo guiado."
    ],
    [
      "¿Cómo llego si vengo en tren desde Cartago?",
      "La ruta de INCOFER llega a la Estación al Atlántico. Desde allí, diríjase al oeste hacia la Plaza de la Cultura y siga por el paseo de la Avenida Central hasta la calle 6. Consulte a INCOFER el servicio y el regreso de ese día antes de salir."
    ],
    [
      "¿Qué conviene confirmar si necesito un acceso sin escalones?",
      "La Municipalidad indica que el mercado cuenta con una instalación accesible. Pregunte qué puerta está habilitada ese día y si desde ella puede llegar al puesto o baño que necesita. Viator indica por separado que el paseo guiado no es accesible en silla de ruedas."
    ],
    [
      "¿Dónde se reúne el paseo de Viator y cuánto dura dentro del mercado?",
      "La ficha indica Los Presentes, frente al Banco Central en calle 4, como punto de encuentro, y Mr. Sloth Coffee Shop como punto final. Calcula aproximadamente una hora en el Mercado Central de unas tres horas y media totales. Confirme la hora, las paradas y las degustaciones de su reserva."
    ],
    [
      "¿Me alcanza una hora para comer y recorrer los pasillos?",
      "Calcule entre 60 y 90 minutos para una vuelta corta y una comida. Reserve entre una hora y media y dos horas si quiere comparar puestos, comprar y comer con calma. Para añadir el teatro por dentro, consulte su horario y deje un bloque aparte."
    ],
    [
      "¿Qué hago si llueve durante el paseo por el centro?",
      "Priorice la comida y un tramo de pasillos bajo techo. Acorte el recorrido exterior y deje la Plaza de la Cultura para cuando escampe. Si decide sustituirla por una visita interior al teatro o a un museo, confirme que esté abierto y si necesita entrada."
    ]
  ],
  "en": [
    [
      "Which entrance should I use from Plaza de la Cultura?",
      "Follow Central Avenue west to Calle 6 and use an open doorway when you reach the market block. The building extends to Calle 8 and Avenue 1. A map pin marks the building, rather than which doors are open."
    ],
    [
      "Is the market open on Sundays and public holidays?",
      "The municipality lists Sunday 08:00–18:00, while the Maps listing checked on 23 October 2026 marked Sunday closed. Before a Sunday or holiday trip, confirm with the administration at +506 2547 6381. Check with an individual stall too if it is the reason for your visit."
    ],
    [
      "Where should my group meet if we split up?",
      "Agree on an outside doorway by its street and avenue before you enter. Save that point on your phone if helpful. If an aisle is busy or you lose your bearings, return to the doorway instead of looking for each other inside."
    ],
    [
      "Do I need to pay or reserve to enter the market?",
      "Visiting on your own is free and requires no reservation. Pay for the food or goods you choose. A Viator booking pays for a guided activity and does not serve as market admission."
    ],
    [
      "What should I order on a short first visit?",
      "Pick a soda with a menu you can see and ask about the daily casado, or make one ice-cream stop if you only want dessert. On a tight schedule, allow for a seat to be unavailable and skip extra shopping."
    ],
    [
      "Is sorbetera ice cream a dairy-free sorbet?",
      "The market’s traditional recipe uses milk and cream. If you avoid dairy or have an allergy, name the ingredient you need to avoid and ask the stall what goes into the version it serves."
    ],
    [
      "What should I budget for food?",
      "There is no single market food price. Stalls set their own prices and the total depends on what you order. Ask for the amount in colones, whether a drink or sides are included and how you can pay. Budget for any guided booking separately."
    ],
    [
      "How do I get there by train from Cartago?",
      "The INCOFER route arrives at Estación al Atlántico. Head west toward Plaza de la Cultura and continue along pedestrian Central Avenue to Calle 6. Check that day’s service and your return train with INCOFER before leaving."
    ],
    [
      "What should I check if I need step-free access?",
      "The municipality lists an accessible facility at the market. Ask which entrance is available that day and whether you can reach the stall or toilet you need from it. Separately, Viator lists the guided walk as not wheelchair accessible."
    ],
    [
      "Where does the Viator walk meet, and how long is the market stop?",
      "The listing gives Los Presentes in front of the Central Bank on Calle 4 as the meeting point, and Mr. Sloth Coffee Shop as the end point. It allows about one hour at the Central Market out of roughly 3½ hours overall. Confirm the time, stops and tastings for your booking."
    ],
    [
      "Is an hour enough to eat and see the market?",
      "Allow 60 to 90 minutes for a short loop and a meal. Set aside 1½ to 2 hours if you want to compare stalls, shop and eat at a relaxed pace. Check theater hours and reserve a separate block if you want to go inside."
    ],
    [
      "What should I do if it rains during my downtown walk?",
      "Prioritize a meal and a few indoor aisles. Shorten the outdoor route and save Plaza de la Cultura for a break in the rain. If you switch to an indoor theater or museum visit, check opening and admission first."
    ]
  ]
};

export function faqItems(locale: Locale) {
  return marketFaq[locale];
}

export type { Dict };
