/*
 * Textos de la web en Català (ca), Castellà (es) i Anglès (en).
 * Per editar un text, canvia'l als tres idiomes mantenint la mateixa clau.
 * Les claus s'usen a l'HTML amb data-i18n="seccio.clau".
 */
window.CONTENT = {
  ca: {
    meta: {
      title: "Andrés Roldán Baldó · Màrqueting Digital",
      description: "Andrés Roldán Baldó — Responsable de Màrqueting Digital. Estratègia, analítica, email marketing, continguts i funnel de conversió en entorns B2B i B2C."
    },
    ui: {
      skip: "Salta al contingut",
      navLabel: "Navegació principal",
      langLabel: "Idioma",
      openMenu: "Obrir menú",
      closeMenu: "Tancar menú",
      close: "Tancar",
      downloadCv: "Descarregar CV",
      downloadCvLong: "Descarregar CV (PDF, castellà)",
      footer: "Fet a mida · Allotjat a GitHub Pages",
      toTop: "Tornar a dalt ↑",
      present: "Actualitat"
    },
    nav: { about: "Sobre mi", experience: "Experiència", skills: "Competències", portfolio: "Projectes", contact: "Contacte" },
    hero: {
      eyebrow: "Màrqueting digital estratègic",
      title: "Converteixo dades en <em>decisions</em> que fan créixer el negoci.",
      lead: "Sóc l'Andrés Roldán, Responsable de Màrqueting Digital. Estratègia, analítica, email marketing, continguts i funnel de conversió en entorns B2B i B2C.",
      ctaPortfolio: "Veure projectes",
      ctaContact: "Contacte",
      float1: "Data-driven",
      float2: "Funnel & leads",
      facts: [
        { value: "ADE + MKT", label: "Doble grau · UPC" },
        { value: "B2B · B2C", label: "Experiència en tots dos" },
        { value: "CA · ES · EN", label: "Idiomes de treball" }
      ]
    },
    about: {
      kicker: "Sobre mi",
      title: "Analitzar, detectar, prioritzar i executar.",
      p1: "Sóc professional del màrqueting digital amb doble grau en ADE i Màrqueting i Comunicació Digital (Euncet, UPC). Actualment lidero de forma autònoma el màrqueting d'una empresa en plena transformació digital: estratègia, analítica, email marketing, continguts, funnel de conversió i fires.",
      p2: "Perfil analític i orientat a resultats, amb experiència en entorns B2B i B2C i capacitat per traduir les dades en decisions i presentar-les a Direcció.",
      method: [
        { title: "Analitzar", text: "Dades de web, email i xarxes com a punt de partida." },
        { title: "Detectar", text: "Identificar què falla i on hi ha oportunitat." },
        { title: "Prioritzar", text: "Ordenar les accions segons l'impacte esperat." },
        { title: "Executar", text: "Implementar, mesurar i reportar amb KPIs clars." }
      ]
    },
    experience: {
      kicker: "Trajectòria",
      title: "Experiència professional",
      items: [
        {
          id: "exp-tecnotrip",
          role: "Responsable de Màrqueting Digital",
          company: "Tecnotrip, S.A.",
          place: "Terrassa, Barcelona",
          start: "Juny 2025",
          end: null,
          bullets: [
            "Màrqueting digital de l'empresa de principi a fi: web, SEO i visibilitat a la IA, email, analítica i continguts.",
            "Neteja i segmentació de la base d'email: el rebot passa del 18,8 % al 0,9 % (Mailchimp, jul–set contra oct–nov de 2026).",
            "Sistema de mesura de leads: formularis amb origen, GA4, Tag Manager i Looker Studio.",
            "Implantació de Zoho CRM: selecció, pilot, configuració, càrrega de dades i primeres sessions de formació.",
            "Automatitzacions i procediments amb IA per a auditories, continguts i segmentació.",
            "Prospecció de mercats: demanda per país, competència i canal d'entrada.",
            "Fires: gràfica de l'estand, contingut i captació a Alimentaria FoodTech 2026."
          ],
          tags: ["Estratègia", "GA4", "Looker Studio", "Email", "Fires"]
        },
        {
          id: "exp-grifoll",
          role: "Becari de Màrqueting Digital",
          company: "Grifoll Print Solutions",
          place: "Rubí, Barcelona",
          start: "Gener 2025",
          end: "Juny 2025",
          bullets: [
            "Participació en la integració del CRM HubSpot, amb suport en la configuració i la gestió de comandes amb WordPress.",
            "Anàlisi de mercat i benchmarking competitiu en sectors industrials com a suport a la presa de decisions.",
            "Optimització de marketplaces digitals i campanyes de performance B2B."
          ],
          tags: ["HubSpot", "WordPress", "Benchmarking", "B2B"]
        },
        {
          id: "exp-gosailing",
          role: "Tècnic de Màrqueting i Administració",
          company: "GoSailingBCN",
          place: "Barcelona",
          start: "2022",
          end: "2024",
          bullets: [
            "Gestió autònoma de les xarxes socials de la marca.",
            "Disseny i seguiment de campanyes SEM de captació de clients al sector nàutic.",
            "Coordinació de proveïdors, reserves, pressupostos i documentació comercial en entorn B2C."
          ],
          tags: ["Social Media", "SEM", "B2C"]
        }
      ]
    },
    education: {
      kicker: "Formació",
      degree: "Doble Grau en ADE i Màrqueting i Comunicació Digital",
      langsTitle: "Idiomes",
      langs: [
        { name: "Català", level: "Natiu", pct: 100 },
        { name: "Castellà", level: "Natiu", pct: 100 },
        { name: "Anglès", level: "B2 · ús professional", pct: 70 }
      ]
    },
    skills: {
      kicker: "Competències",
      title: "Eines i especialitats",
      softTitle: "Soft skills",
      groups: [
        { icon: "target", title: "Estratègia digital", items: ["Planificació estratègica", "Funnel i lead generation", "Growth marketing", "Màrqueting de continguts", "B2B i B2C"] },
        { icon: "mail", title: "Email marketing i CRM", items: ["Mailchimp", "Zoho CRM", "HubSpot", "Segmentació", "Automatitzacions", "Nurturing", "Lliurabilitat", "RGPD"] },
        { icon: "chart", title: "Analítica i dades", items: ["Google Analytics 4", "Search Console", "Looker Studio", "Pla de mesura", "Key events", "UTMs"] },
        { icon: "funnel", title: "SEO i paid", items: ["SEO on-page", "SEO de continguts", "Google Ads (cerca)", "Google Tag Manager"] },
        { icon: "spark", title: "Contingut i disseny", items: ["Canva", "Affinity Designer", "Affinity Publisher", "DaVinci Resolve", "Vídeo per a xarxes"] },
        { icon: "event", title: "Web, IA i ofimàtica", items: ["WordPress", "Claude", "Claude Code", "Make", "Excel avançat", "Microsoft 365"] }
      ],
      soft: ["Pensament analític", "Autonomia", "Orientació a resultats", "Comunicació amb Direcció", "Adaptabilitat", "Gestió del temps"]
    },
    portfolio: {
      kicker: "Projectes",
      title: "Projectes destacats",
      intro: "Projectes que lidero com a Responsable de Màrqueting Digital a Tecnotrip, cadascun amb les seves dades.",
      problem: "Problema",
      result: "Resultat",
      execution: "Què s'ha fet",
      viewCase: "Veure cas complet"
    },
    figures: {
      title: "La xifra que llueix i la xifra real",
      head: ["La xifra que llueix", "La xifra real", "Font"],
      rows: [
        ["+36 % de sessions a la web", "El 55 % dels usuaris eren probablement bots; la cerca orgànica era plana", "GA4, oct 2025 – oct 2026"],
        ["32,5 % d'obertura", "Entre el 19 % i el 28 % d'obertura humana estimada", "Mailchimp, oct–nov 2026"],
        ["4.412 clics a les newsletters", "3.544 eren d'escàners antispam", "Mailchimp, 2026"],
        ["Posició mitjana a Google: de 26,5 a 13,2", "Va «millorar» perquè van desaparèixer el 44 % de les impressions", "Search Console, jul–oct 2025 contra 2026"]
      ]
    },
    cases: {
      caseStudy: "Cas d'estudi",
      home: "Inici",
      projects: "Projectes",
      breadcrumbLabel: "Ruta de navegació",
      status: { audit_done: "Auditoria completada", in_progress: "En execució", measured: "Resultats mesurats" },
      phasesLabel: "Fases del projecte",
      phases: ["Auditoria", "Execució", "Mesura"],
      role: "Rol",
      period: "Període",
      tools: "Eines",
      context: "Context",
      baseline: "Punt de partida",
      findings: "Troballes",
      actions: "Què he fet",
      done: "Fet",
      planned: "Previst",
      results: "Resultats",
      summary: "En resum",
      data: "Dades",
      decision: "La decisió",
      notWorking: "Què encara no funciona",
      nextReading: "Propera lectura",
      benchmark: "Referència",
      source: "Font",
      tracking: "Què mesurem",
      baselineCaption: "Punt de partida dels KPIs",
      tableCaption: "Evolució dels KPIs: abans → després",
      kpi: "KPI",
      before: "Abans",
      after: "Després",
      target: "Objectiu",
      learningsAndNext: "Aprenentatges i següents passos",
      learnings: "Aprenentatges",
      next: "Següents passos",
      caseNavLabel: "Navegació entre casos",
      prev: "Cas anterior",
      nextCase: "Cas següent",
      backProjects: "Tornar a Projectes",
      backCv: "Veure la meva experiència a Tecnotrip",
      notFound: "Aquest cas encara no està disponible.",
      loadError: "No s'han pogut carregar les dades dels casos."
    },
    contact: {
      kicker: "Contacte",
      title: "Connectem?",
      text: "Si vols parlar de màrqueting digital o contactar amb mi per qualsevol motiu professional, escriu-me o connecta amb mi a LinkedIn.",
      email: "Escriu-me"
    }
  },

  es: {
    meta: {
      title: "Andrés Roldán Baldó · Marketing Digital",
      description: "Andrés Roldán Baldó — Responsable de Marketing Digital. Estrategia, analítica, email marketing, contenidos y funnel de conversión en entornos B2B y B2C."
    },
    ui: {
      skip: "Saltar al contenido",
      navLabel: "Navegación principal",
      langLabel: "Idioma",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      close: "Cerrar",
      downloadCv: "Descargar CV",
      downloadCvLong: "Descargar CV (PDF)",
      footer: "Hecho a medida · Alojado en GitHub Pages",
      toTop: "Volver arriba ↑",
      present: "Actualidad"
    },
    nav: { about: "Sobre mí", experience: "Experiencia", skills: "Competencias", portfolio: "Proyectos", contact: "Contacto" },
    hero: {
      eyebrow: "Marketing digital estratégico",
      title: "Convierto datos en <em>decisiones</em> que hacen crecer el negocio.",
      lead: "Soy Andrés Roldán, Responsable de Marketing Digital. Estrategia, analítica, email marketing, contenidos y funnel de conversión en entornos B2B y B2C.",
      ctaPortfolio: "Ver proyectos",
      ctaContact: "Contacto",
      float1: "Data-driven",
      float2: "Funnel & leads",
      facts: [
        { value: "ADE + MKT", label: "Doble grado · UPC" },
        { value: "B2B · B2C", label: "Experiencia en ambos" },
        { value: "CA · ES · EN", label: "Idiomas de trabajo" }
      ]
    },
    about: {
      kicker: "Sobre mí",
      title: "Analizar, detectar, priorizar y ejecutar.",
      p1: "Soy profesional del marketing digital con doble grado en ADE y Marketing y Comunicación Digital (Euncet, UPC). Actualmente lidero de forma autónoma el marketing de una empresa en plena transformación digital: estrategia, analítica, email marketing, contenidos, funnel de conversión y ferias.",
      p2: "Perfil analítico y orientado a resultados, con experiencia en entornos B2B y B2C y capacidad para traducir los datos en decisiones y presentarlas a Dirección.",
      method: [
        { title: "Analizar", text: "Datos de web, email y redes como punto de partida." },
        { title: "Detectar", text: "Identificar qué falla y dónde hay oportunidad." },
        { title: "Priorizar", text: "Ordenar las acciones según su impacto esperado." },
        { title: "Ejecutar", text: "Implementar, medir y reportar con KPIs claros." }
      ]
    },
    experience: {
      kicker: "Trayectoria",
      title: "Experiencia profesional",
      items: [
        {
          id: "exp-tecnotrip",
          role: "Responsable de Marketing Digital",
          company: "Tecnotrip, S.A.",
          place: "Terrassa, Barcelona",
          start: "Jun. 2025",
          end: null,
          bullets: [
            "Marketing digital de la empresa de principio a fin: web, SEO y visibilidad en la IA, email, analítica y contenidos.",
            "Limpieza y segmentación de la base de email: el rebote pasa del 18,8 % al 0,9 % (Mailchimp, jul–sep frente a oct–nov de 2026).",
            "Sistema de medición de leads: formularios con origen, GA4, Tag Manager y Looker Studio.",
            "Implantación de Zoho CRM: selección, piloto, configuración, carga de datos y primeras sesiones de formación.",
            "Automatizaciones y procedimientos con IA para auditorías, contenidos y segmentación.",
            "Prospección de mercados: demanda por país, competencia y canal de entrada.",
            "Ferias: gráfica del estand, contenido y captación en Alimentaria FoodTech 2026."
          ],
          tags: ["Estrategia", "GA4", "Looker Studio", "Email", "Ferias"]
        },
        {
          id: "exp-grifoll",
          role: "Becario de Marketing Digital",
          company: "Grifoll Print Solutions",
          place: "Rubí, Barcelona",
          start: "Ene. 2025",
          end: "Jun. 2025",
          bullets: [
            "Participación en la integración del CRM HubSpot, con apoyo en la configuración y la gestión de pedidos con WordPress.",
            "Análisis de mercado y benchmarking competitivo en sectores industriales como apoyo a la toma de decisiones.",
            "Optimización de marketplaces digitales y campañas de performance B2B."
          ],
          tags: ["HubSpot", "WordPress", "Benchmarking", "B2B"]
        },
        {
          id: "exp-gosailing",
          role: "Técnico de Marketing y Administración",
          company: "GoSailingBCN",
          place: "Barcelona",
          start: "2022",
          end: "2024",
          bullets: [
            "Gestión autónoma de las redes sociales de la marca.",
            "Diseño y seguimiento de campañas SEM de captación de clientes en el sector náutico.",
            "Coordinación de proveedores, reservas, presupuestos y documentación comercial en entorno B2C."
          ],
          tags: ["Social Media", "SEM", "B2C"]
        }
      ]
    },
    education: {
      kicker: "Formación",
      degree: "Doble Grado en ADE y Marketing y Comunicación Digital",
      langsTitle: "Idiomas",
      langs: [
        { name: "Catalán", level: "Nativo", pct: 100 },
        { name: "Español", level: "Nativo", pct: 100 },
        { name: "Inglés", level: "B2 · uso profesional", pct: 70 }
      ]
    },
    skills: {
      kicker: "Competencias",
      title: "Herramientas y especialidades",
      softTitle: "Soft skills",
      groups: [
        { icon: "target", title: "Estrategia digital", items: ["Planificación estratégica", "Funnel y lead generation", "Growth marketing", "Marketing de contenidos", "B2B y B2C"] },
        { icon: "mail", title: "Email marketing y CRM", items: ["Mailchimp", "Zoho CRM", "HubSpot", "Segmentación", "Automatizaciones", "Nurturing", "Entregabilidad", "RGPD"] },
        { icon: "chart", title: "Analítica y datos", items: ["Google Analytics 4", "Search Console", "Looker Studio", "Plan de medición", "Key events", "UTMs"] },
        { icon: "funnel", title: "SEO y paid", items: ["SEO on-page", "SEO de contenidos", "Google Ads (búsqueda)", "Google Tag Manager"] },
        { icon: "spark", title: "Contenido y diseño", items: ["Canva", "Affinity Designer", "Affinity Publisher", "DaVinci Resolve", "Vídeo para redes"] },
        { icon: "event", title: "Web, IA y ofimática", items: ["WordPress", "Claude", "Claude Code", "Make", "Excel avanzado", "Microsoft 365"] }
      ],
      soft: ["Pensamiento analítico", "Autonomía", "Orientación a resultados", "Comunicación con Dirección", "Adaptabilidad", "Gestión del tiempo"]
    },
    portfolio: {
      kicker: "Proyectos",
      title: "Proyectos destacados",
      intro: "Proyectos que lidero como Responsable de Marketing Digital en Tecnotrip, cada uno con sus datos.",
      problem: "Problema",
      result: "Resultado",
      execution: "Qué se ha hecho",
      viewCase: "Ver caso completo"
    },
    figures: {
      title: "La cifra que luce y la cifra real",
      head: ["La cifra que luce", "La cifra real", "Fuente"],
      rows: [
        ["+36 % de sesiones en la web", "El 55 % de los usuarios eran probablemente bots; la búsqueda orgánica era plana", "GA4, oct 2025 – oct 2026"],
        ["32,5 % de apertura", "Entre el 19 % y el 28 % de apertura humana estimada", "Mailchimp, oct–nov 2026"],
        ["4.412 clics en las newsletters", "3.544 eran de escáneres antispam", "Mailchimp, 2026"],
        ["Posición media en Google: de 26,5 a 13,2", "«Mejoró» porque desaparecieron el 44 % de las impresiones", "Search Console, jul–oct 2025 frente a 2026"]
      ]
    },
    cases: {
      caseStudy: "Caso de estudio",
      home: "Inicio",
      projects: "Proyectos",
      breadcrumbLabel: "Ruta de navegación",
      status: { audit_done: "Auditoría completada", in_progress: "En ejecución", measured: "Resultados medidos" },
      phasesLabel: "Fases del proyecto",
      phases: ["Auditoría", "Ejecución", "Medición"],
      role: "Rol",
      period: "Periodo",
      tools: "Herramientas",
      context: "Contexto",
      baseline: "Punto de partida",
      findings: "Hallazgos",
      actions: "Qué he hecho",
      done: "Hecho",
      planned: "Previsto",
      results: "Resultados",
      summary: "En resumen",
      data: "Datos",
      decision: "La decisión",
      notWorking: "Qué todavía no funciona",
      nextReading: "Próxima lectura",
      benchmark: "Referencia",
      source: "Fuente",
      tracking: "Qué medimos",
      baselineCaption: "Punto de partida de los KPIs",
      tableCaption: "Evolución de los KPIs: antes → después",
      kpi: "KPI",
      before: "Antes",
      after: "Después",
      target: "Objetivo",
      learningsAndNext: "Aprendizajes y siguientes pasos",
      learnings: "Aprendizajes",
      next: "Siguientes pasos",
      caseNavLabel: "Navegación entre casos",
      prev: "Caso anterior",
      nextCase: "Caso siguiente",
      backProjects: "Volver a Proyectos",
      backCv: "Ver mi experiencia en Tecnotrip",
      notFound: "Este caso todavía no está disponible.",
      loadError: "No se han podido cargar los datos de los casos."
    },
    contact: {
      kicker: "Contacto",
      title: "¿Conectamos?",
      text: "Si quieres hablar de marketing digital o contactar conmigo por cualquier motivo profesional, escríbeme o conecta conmigo en LinkedIn.",
      email: "Escríbeme"
    }
  },

  en: {
    meta: {
      title: "Andrés Roldán Baldó · Digital Marketing",
      description: "Andrés Roldán Baldó — Digital Marketing Manager. Strategy, analytics, email marketing, content and conversion funnels in B2B and B2C environments."
    },
    ui: {
      skip: "Skip to content",
      navLabel: "Main navigation",
      langLabel: "Language",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      close: "Close",
      downloadCv: "Download CV",
      downloadCvLong: "Download CV (PDF, Spanish)",
      footer: "Custom-built · Hosted on GitHub Pages",
      toTop: "Back to top ↑",
      present: "Present"
    },
    nav: { about: "About", experience: "Experience", skills: "Skills", portfolio: "Projects", contact: "Contact" },
    hero: {
      eyebrow: "Strategic digital marketing",
      title: "I turn data into <em>decisions</em> that grow the business.",
      lead: "I'm Andrés Roldán, Digital Marketing Manager. Strategy, analytics, email marketing, content and conversion funnels across B2B and B2C.",
      ctaPortfolio: "See projects",
      ctaContact: "Contact",
      float1: "Data-driven",
      float2: "Funnel & leads",
      facts: [
        { value: "BA + MKT", label: "Double degree · UPC" },
        { value: "B2B · B2C", label: "Experience in both" },
        { value: "CA · ES · EN", label: "Working languages" }
      ]
    },
    about: {
      kicker: "About",
      title: "Analyse, detect, prioritise, execute.",
      p1: "I'm a digital marketing professional with a double degree in Business Administration and Digital Marketing & Communication (Euncet, UPC). I currently lead marketing autonomously at a company undergoing digital transformation: strategy, analytics, email marketing, content, conversion funnel and trade fairs.",
      p2: "Analytical and results-driven, with B2B and B2C experience and the ability to turn data into decisions and present them to senior management.",
      method: [
        { title: "Analyse", text: "Web, email and social data as the starting point." },
        { title: "Detect", text: "Find what's not working and where the opportunity is." },
        { title: "Prioritise", text: "Rank actions by expected impact." },
        { title: "Execute", text: "Implement, measure and report with clear KPIs." }
      ]
    },
    experience: {
      kicker: "Career",
      title: "Professional experience",
      items: [
        {
          id: "exp-tecnotrip",
          role: "Digital Marketing Manager",
          company: "Tecnotrip, S.A.",
          place: "Terrassa, Barcelona",
          start: "Jun 2025",
          end: null,
          bullets: [
            "The company's digital marketing from start to finish: website, SEO and AI visibility, email, analytics and content.",
            "Email database clean-up and segmentation: the bounce rate went from 18.8% to 0.9% (Mailchimp, Jul–Sep vs. Oct–Nov 2026).",
            "Lead measurement system: forms that record the source, GA4, Tag Manager and Looker Studio.",
            "Zoho CRM rollout: selection, pilot, setup, data loading and first training sessions.",
            "AI-assisted automations and procedures for audits, content and segmentation.",
            "Market research: demand by country, competition and entry channel.",
            "Trade fairs: booth graphics, content and lead capture at Alimentaria FoodTech 2026."
          ],
          tags: ["Strategy", "GA4", "Looker Studio", "Email", "Trade fairs"]
        },
        {
          id: "exp-grifoll",
          role: "Digital Marketing Intern",
          company: "Grifoll Print Solutions",
          place: "Rubí, Barcelona",
          start: "Jan 2025",
          end: "Jun 2025",
          bullets: [
            "Took part in the HubSpot CRM rollout, supporting setup and order management with WordPress.",
            "Market analysis and competitive benchmarking in industrial sectors to support decision-making.",
            "Optimised digital marketplaces and B2B performance campaigns."
          ],
          tags: ["HubSpot", "WordPress", "Benchmarking", "B2B"]
        },
        {
          id: "exp-gosailing",
          role: "Marketing & Administration Specialist",
          company: "GoSailingBCN",
          place: "Barcelona",
          start: "2022",
          end: "2024",
          bullets: [
            "Managed the brand's social media autonomously.",
            "Designed and monitored SEM campaigns to acquire customers in the nautical sector.",
            "Coordinated suppliers, bookings, quotes and sales documentation in a B2C environment."
          ],
          tags: ["Social Media", "SEM", "B2C"]
        }
      ]
    },
    education: {
      kicker: "Education",
      degree: "Double Degree in Business Administration and Digital Marketing & Communication",
      langsTitle: "Languages",
      langs: [
        { name: "Catalan", level: "Native", pct: 100 },
        { name: "Spanish", level: "Native", pct: 100 },
        { name: "English", level: "B2 · professional use", pct: 70 }
      ]
    },
    skills: {
      kicker: "Skills",
      title: "Tools and specialties",
      softTitle: "Soft skills",
      groups: [
        { icon: "target", title: "Digital strategy", items: ["Strategic planning", "Funnel & lead generation", "Growth marketing", "Content marketing", "B2B & B2C"] },
        { icon: "mail", title: "Email marketing & CRM", items: ["Mailchimp", "Zoho CRM", "HubSpot", "Segmentation", "Automation", "Nurturing", "Deliverability", "GDPR"] },
        { icon: "chart", title: "Analytics & data", items: ["Google Analytics 4", "Search Console", "Looker Studio", "Measurement plan", "Key events", "UTMs"] },
        { icon: "funnel", title: "SEO & paid", items: ["On-page SEO", "Content SEO", "Google Ads (search)", "Google Tag Manager"] },
        { icon: "spark", title: "Content & design", items: ["Canva", "Affinity Designer", "Affinity Publisher", "DaVinci Resolve", "Social video"] },
        { icon: "event", title: "Web, AI & office", items: ["WordPress", "Claude", "Claude Code", "Make", "Advanced Excel", "Microsoft 365"] }
      ],
      soft: ["Analytical thinking", "Autonomy", "Results orientation", "Communicating with management", "Adaptability", "Time management"]
    },
    portfolio: {
      kicker: "Projects",
      title: "Featured projects",
      intro: "Projects I lead as Digital Marketing Manager at Tecnotrip, each with its own data.",
      problem: "Problem",
      result: "Result",
      execution: "What was done",
      viewCase: "View full case"
    },
    figures: {
      title: "The figure that shines and the real one",
      head: ["The figure that shines", "The real figure", "Source"],
      rows: [
        ["+36% website sessions", "55% of users were probably bots; organic search was flat", "GA4, Oct 2025 – Oct 2026"],
        ["32.5% open rate", "Between 19% and 28% estimated human opens", "Mailchimp, Oct–Nov 2026"],
        ["4,412 newsletter clicks", "3,544 came from anti-spam scanners", "Mailchimp, 2026"],
        ["Average Google position: from 26.5 to 13.2", "It “improved” because 44% of impressions disappeared", "Search Console, Jul–Oct 2025 vs. 2026"]
      ]
    },
    cases: {
      caseStudy: "Case study",
      home: "Home",
      projects: "Projects",
      breadcrumbLabel: "Breadcrumb",
      status: { audit_done: "Audit completed", in_progress: "In progress", measured: "Results measured" },
      phasesLabel: "Project phases",
      phases: ["Audit", "Execution", "Measurement"],
      role: "Role",
      period: "Period",
      tools: "Tools",
      context: "Context",
      baseline: "Starting point",
      findings: "Findings",
      actions: "What I did",
      done: "Done",
      planned: "Planned",
      results: "Results",
      summary: "In short",
      data: "Data",
      decision: "The decision",
      notWorking: "What isn't working yet",
      nextReading: "Next reading",
      benchmark: "Benchmark",
      source: "Source",
      tracking: "What we track",
      baselineCaption: "KPI starting point",
      tableCaption: "KPI evolution: before → after",
      kpi: "KPI",
      before: "Before",
      after: "After",
      target: "Target",
      learningsAndNext: "Learnings and next steps",
      learnings: "Learnings",
      next: "Next steps",
      caseNavLabel: "Case navigation",
      prev: "Previous case",
      nextCase: "Next case",
      backProjects: "Back to Projects",
      backCv: "See my experience at Tecnotrip",
      notFound: "This case isn't available yet.",
      loadError: "The case data couldn't be loaded."
    },
    contact: {
      kicker: "Contact",
      title: "Let's connect",
      text: "If you'd like to talk about digital marketing or get in touch for any professional reason, email me or connect with me on LinkedIn.",
      email: "Email me"
    }
  }
};

// Competències: eina → feina on s'ha fet servir (id de l'experiència)
window.TOOL_LINKS = {
  "Mailchimp": "exp-tecnotrip",
  "Zoho CRM": "exp-tecnotrip",
  "HubSpot": "exp-grifoll",
  "Google Analytics 4": "exp-tecnotrip",
  "Search Console": "exp-tecnotrip",
  "Looker Studio": "exp-tecnotrip",
  "Google Tag Manager": "exp-tecnotrip",
  "Google Ads (cerca)": "exp-gosailing",
  "Google Ads (búsqueda)": "exp-gosailing",
  "Google Ads (search)": "exp-gosailing",
  "Canva": "exp-tecnotrip",
  "Affinity Designer": "exp-tecnotrip",
  "Affinity Publisher": "exp-tecnotrip",
  "DaVinci Resolve": "exp-tecnotrip",
  "WordPress": "exp-grifoll",
  "Claude": "exp-tecnotrip",
  "Claude Code": "exp-tecnotrip",
  "Make": "exp-tecnotrip"
};
