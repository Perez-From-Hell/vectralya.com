import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Linkedin,
} from "lucide-react";

const LINKEDIN_URL = "https://www.linkedin.com/company/vectralya";
import heroCloud from "../assets/hero-cloud.jpg";
import heroCloudWebp from "../assets/hero-cloud.webp";

const SITE_TITLE = "Consultora Cloud en Perú y Chile | VECTRALYA";
const SITE_DESCRIPTION =
  "Consultora cloud en Perú y Chile: assessment, migración a la nube, arquitectura AWS/Azure/GCP, FinOps, DevSecOps e ISO 27001. Diagnóstico inicial sin compromiso.";
const OG_DESCRIPTION =
  "Consultora cloud para empresas en Perú y Chile. Estrategia, migración a la nube, arquitectura, seguridad y FinOps con AWS, Azure y Google Cloud.";

const AREA_SERVED = [
  { "@type": "Country", name: "Perú" },
  { "@type": "Country", name: "Chile" },
  { "@type": "Country", name: "España" },
  { "@type": "City", name: "Lima" },
  { "@type": "City", name: "Santiago" },
] as const;

const ORG_ID = "https://vectralya.com/#organization";
const WEBSITE_ID = "https://vectralya.com/#website";
const FAQ_ID = "https://vectralya.com/#faq";

const services = [
  {
    num: "01",
    id: "estrategia-assessment",
    title: "Estrategia y Assessment",
    lead: "Diagnóstico de madurez cloud, readiness, roadmap de migración y FinOps orientado a resultados.",
    support:
      "Ayudamos a empresas en Perú y Chile a decidir cómo migrar a la nube con un assessment claro: estado actual, riesgos, costos estimados y un plan priorizado de consultoría AWS, Azure o Google Cloud.",
    items: [
      "Assessment de madurez cloud",
      "Cloud readiness assessment",
      "Roadmap de migración (lift-and-shift vs. re-arquitectura)",
      "FinOps y optimización de costos",
    ],
  },
  {
    num: "02",
    id: "arquitectura-implementacion",
    title: "Arquitectura e Implementación",
    lead: "Diseño y puesta en marcha de plataformas cloud que escalan sin fricción.",
    support:
      "Definimos e implementamos arquitectura cloud alineada al negocio: entornos seguros, automatizados y listos para crecer, con patrones cloud-native, híbridos o multi-cloud según tu realidad operativa.",
    items: [
      "Diseño de arquitecturas cloud-native",
      "Arquitectura multi-cloud o híbrida",
      "Implementación con Infrastructure as Code (IaC)",
      "Landing zones y bases operativas en AWS, Azure o GCP",
    ],
  },
  {
    num: "03",
    id: "seguridad",
    title: "Seguridad",
    lead: "Postura defensiva integrada en cada capa, antes del despliegue, no después.",
    support:
      "Integramos DevSecOps y controles alineados a buenas prácticas e ISO 27001 para reducir exposición, endurecer identidades y proteger datos en la nube desde el diseño de la arquitectura.",
    items: [
      "Cloud security assessment (IAM, configuración, exposición)",
      "DevSecOps: seguridad integrada en el pipeline",
      "Cumplimiento normativo (ISO 27001)",
    ],
  },
  {
    num: "04",
    id: "formacion-mentoring",
    title: "Formación y Mentoring",
    lead: "Equipos autónomos, con criterio técnico propio y capacidad de operar lo construido.",
    support:
      "Capacitamos a tus equipos técnicos para operar, optimizar y evolucionar la plataforma cloud con autonomía, sin dependencia permanente del proveedor externo.",
    items: [
      "Capacitación interna en arquitectura cloud",
      "Mentoring técnico para equipos en transición",
      "Playbooks y transferencia de conocimiento",
    ],
  },
  {
    num: "05",
    id: "software-a-medida",
    title: "Software a Medida",
    lead: "Desarrollo y modernización de software sobre tu propia plataforma cloud.",
    support:
      "Desarrollamos y modernizamos aplicaciones legacy para que aprovechen la nube: APIs, integraciones y automatización que reducen fricción operativa y aceleran el time-to-market.",
    items: [
      "Desarrollo de software a medida",
      "Modernización de aplicaciones legacy",
      "APIs e integraciones",
      "Automatización con IaC y scripts",
    ],
  },
  {
    num: "06",
    id: "obsolescencia",
    title: "Obsolescencia de Software e Infraestructura",
    lead: "Identificamos deuda técnica y componentes al final de su ciclo de vida antes de que se conviertan en riesgo operativo, de seguridad o de costo.",
    support:
      "Detectamos obsolescencia de software e infraestructura (EOL/EOS) y priorizamos la modernización por riesgo de negocio, cumplimiento y costo de mantenimiento.",
    items: [
      "Inventario y clasificación de stack obsoleto (SO, runtimes, frameworks, dependencias)",
      "Análisis de EOL/EOS y exposición a vulnerabilidades sin parche",
      "Plan de modernización priorizado por riesgo e impacto de negocio",
    ],
  },
];

const faqs = [
  {
    question: "¿Cuánto cuesta migrar a la nube en Perú?",
    answer:
      "El costo depende del tamaño del stack, el volumen de datos, si es lift-and-shift o re-arquitectura, y del proveedor (AWS, Azure o Google Cloud). En VECTRALYA partimos de un assessment para estimar esfuerzo, riesgos y costos de infraestructura y operación, sin cifras genéricas que no apliquen a tu caso.",
  },
  {
    question: "¿Qué es un assessment de madurez cloud?",
    answer:
      "Es un diagnóstico estructurado del estado actual de tu infraestructura, aplicaciones, seguridad, procesos y costos. Identifica gaps de readiness, prioriza iniciativas y define un roadmap realista de migración o modernización cloud.",
  },
  {
    question: "¿Trabajan con empresas en Chile de forma remota?",
    answer:
      "Sí. Atendemos empresas en Chile y Perú de forma remota, con workshops, arquitectura e implementación por videollamada y colaboración asíncrona. Si más adelante hay oficina física, lo actualizaremos en el sitio.",
  },
  {
    question: "¿AWS, Azure o Google Cloud: cuál conviene a mi empresa?",
    answer:
      "Depende de tu stack actual, skills del equipo, requisitos de cumplimiento, integraciones y modelo de costos. Evaluamos los tres ecosistemas y recomendamos la opción (o un enfoque híbrido/multi-cloud) alineada a tu negocio, no a una preferencia de marca.",
  },
  {
    question: "¿Qué es FinOps y cómo ayuda a reducir costos cloud?",
    answer:
      "FinOps es la práctica de gobernar el gasto cloud con visibilidad, accountability y optimización continua. Ayuda a evitar desperdicio (recursos ociosos, tamaños incorrectos, almacenamiento sin ciclo de vida) y a alinear costos con el valor de negocio.",
  },
  {
    question: "¿Cómo abordan seguridad, DevSecOps e ISO 27001?",
    answer:
      "Integramos seguridad desde el diseño: IAM, configuración segura, controles en el pipeline (DevSecOps) y alineación a buenas prácticas e ISO 27001. El alcance exacto se define según tu sector, datos sensibles y madurez actual.",
  },
  {
    question: "¿Ayudan a modernizar aplicaciones legacy u obsoletas?",
    answer:
      "Sí. Inventariamos software e infraestructura en fin de vida (EOL/EOS), evaluamos riesgo y definimos un plan de modernización o reemplazo priorizado por impacto de negocio, seguridad y costo de mantenimiento.",
  },
  {
    question: "¿Cómo empiezo con VECTRALYA?",
    answer:
      "Puedes solicitar un diagnóstico inicial de 90 minutos sobre tu stack actual. Cuéntanos tu reto en el formulario de contacto o escribe a hola@vectralya.com; respondemos en menos de 24 horas laborables.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: "VECTRALYA",
      url: "https://vectralya.com/",
      logo: "https://vectralya.com/favicon.svg",
      email: "hola@vectralya.com",
      description: SITE_DESCRIPTION,
      sameAs: [LINKEDIN_URL],
      areaServed: [...AREA_SERVED],
      knowsAbout: [
        "Cloud Computing",
        "Consultoría cloud",
        "Amazon Web Services",
        "Microsoft Azure",
        "Google Cloud",
        "Migración a la nube",
        "Arquitectura cloud",
        "FinOps",
        "DevSecOps",
        "ISO 27001",
        "Modernización de aplicaciones legacy",
        "Obsolescencia de software",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de consultoría cloud",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@id": `https://vectralya.com/#servicio-${s.id}` },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: "https://vectralya.com/",
      name: "VECTRALYA",
      description: SITE_DESCRIPTION,
      inLanguage: "es",
      publisher: { "@id": ORG_ID },
    },
    ...services.map((s) => ({
      "@type": "Service",
      "@id": `https://vectralya.com/#servicio-${s.id}`,
      name: s.title,
      description: `${s.lead} ${s.support}`,
      url: `https://vectralya.com/#${s.id}`,
      provider: { "@id": ORG_ID },
      areaServed: [...AREA_SERVED],
      serviceType: s.title,
    })),
    {
      "@type": "FAQPage",
      "@id": FAQ_ID,
      url: "https://vectralya.com/#faq",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: OG_DESCRIPTION },
      { property: "og:url", content: "https://vectralya.com/" },
      { property: "og:image", content: "https://vectralya.com/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: SITE_TITLE },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: OG_DESCRIPTION },
      { name: "twitter:image", content: "https://vectralya.com/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://vectralya.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd),
      },
    ],
  }),
  component: Index,
});

const process = [
  {
    step: "1",
    title: "Diagnosticamos",
    text: "Mapeamos tu stack, costos y riesgos con criterios objetivos.",
  },
  {
    step: "2",
    title: "Diseñamos",
    text: "Definimos arquitectura objetivo, roadmap y KPIs FinOps.",
  },
  {
    step: "3",
    title: "Implementamos",
    text: "Migramos y desplegamos con IaC y seguridad integrada desde el día uno.",
  },
  {
    step: "4",
    title: "Operamos",
    text: "Acompañamos, optimizamos y transferimos conocimiento a tu equipo.",
  },
];

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-brand font-sans text-ink">
      <div className="glow pointer-events-none absolute inset-0" />

      <Nav />

      <header className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 pt-20 pb-16 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-accent backdrop-blur">
            Consultora de Cloud Computing
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight lg:text-6xl">
            <span className="block text-accent">VECTRALYA</span>
            Consultoría cloud que lleva tu nube al nivel de tu ambición.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            Consultora cloud en Perú y Chile: estrategia, migración a la nube, arquitectura,
            seguridad y operaciones que transforman infraestructura en ventaja competitiva medible.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contacto"
              className="rounded-xl bg-accent px-6 py-3.5 font-semibold text-brand transition hover:bg-accent/90"
            >
              Solicita un assessment
            </a>
            <a
              href="#servicios"
              className="rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold backdrop-blur transition hover:bg-white/10"
            >
              Ver servicios
            </a>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted/80">
              Especialistas en los 3 ecosistemas líderes
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-ink backdrop-blur transition hover:border-accent/40">
                <span className="size-2 rounded-full bg-[#FF9900]" /> Amazon Web Services
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-ink backdrop-blur transition hover:border-accent/40">
                <span className="size-2 rounded-full bg-[#0089D6]" /> Microsoft Azure
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-ink backdrop-blur transition hover:border-accent/40">
                <span className="size-2 rounded-full bg-[#34A853]" /> Google Cloud
              </span>
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur-xl">
          <picture>
            <source srcSet={heroCloudWebp} type="image/webp" />
            <img
              src={heroCloud}
              alt="Infraestructura cloud VECTRALYA: panel de arquitectura con nodos de red iluminados"
              width={1024}
              height={768}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </picture>
        </div>
      </header>

      <Services />
      <Process />
      <About />
      <Faq />
      <Contact />

      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-6 py-8 text-sm text-muted md:grid-cols-3">
          <div className="flex items-center gap-2.5 justify-center md:justify-start">
            <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-accent to-indigo-500 font-display text-sm font-bold text-white">
              V
            </span>
            <span className="font-display font-semibold text-ink">VECTRALYA</span>
          </div>

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent sm:text-sm">
              <ShieldCheck className="size-3.5" />
              Web libre de cookies de rastreo
            </span>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-muted transition hover:text-accent sm:text-sm"
            >
              <Linkedin className="size-3.5" aria-hidden="true" />
              LinkedIn
            </a>
          </div>

          <div className="flex flex-col items-center gap-2 text-center text-xs text-muted md:items-end md:text-right">
            <p>© 2026 VECTRALYA · Consultora de Cloud Computing</p>
            <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 md:justify-end">
              <a href="/privacidad" className="transition hover:text-accent">
                Privacidad
              </a>
              <a href="/aviso-legal" className="transition hover:text-accent">
                Aviso legal
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Nav() {
  return (
    <nav className="relative z-10 mx-auto max-w-7xl px-6 pt-6">
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 backdrop-blur-xl">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-indigo-500 font-display font-bold text-white">
            V
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">VECTRALYA</span>
        </div>
        <div className="hidden items-center gap-7 text-sm text-muted md:flex">
          <a href="#servicios" className="transition hover:text-ink">
            Servicios
          </a>
          <a href="#proceso" className="transition hover:text-ink">
            Cómo trabajamos
          </a>
          <a href="#sobre" className="transition hover:text-ink">
            Sobre nosotros
          </a>
          <a href="#faq" className="transition hover:text-ink">
            FAQ
          </a>
        </div>
        <a
          href="#contacto"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-brand transition hover:bg-accent/90"
        >
          Hablemos
        </a>
      </div>
    </nav>
  );
}

function Services() {
  return (
    <section id="servicios" className="relative z-10 mx-auto max-w-7xl scroll-mt-8 px-6 py-16">
      <div className="mb-10 flex flex-col gap-3">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Servicios
        </span>
        <h2 className="font-display text-4xl font-bold tracking-tight">
          Todo el ciclo de tu nube, sin puntos ciegos
        </h2>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.num}
            id={s.id}
            className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:bg-white/[0.08]"
          >
            <div className="grid size-11 place-items-center rounded-xl bg-accent/15 font-display font-bold text-accent">
              {s.num}
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.lead}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">{s.support}</p>
            <ul className="mt-4 space-y-2 text-sm text-ink/80">
              {s.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="rounded-2xl border border-accent/30 bg-accent/10 p-6 backdrop-blur-xl">
          <h3 className="font-display text-xl font-semibold text-accent">
            ¿No sabes por dónde empezar?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            Comenzamos con un diagnóstico gratuito de 90 minutos sobre tu stack actual.
          </p>
          <a
            href="#contacto"
            className="mt-5 inline-flex items-center gap-1.5 font-semibold text-accent transition-all hover:gap-2.5"
          >
            Reserva diagnóstico <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="proceso" className="relative z-10 mx-auto max-w-7xl scroll-mt-8 px-6 py-16">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:p-12">
        <div className="mb-10 max-w-xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Cómo trabajamos
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight">
            Un método claro, del diagnóstico a la operación
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-4">
          {process.map((p) => (
            <div key={p.step} className="rounded-2xl border border-white/10 bg-brand/40 p-6">
              <span className="font-display text-4xl font-bold text-accent/40">{p.step}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="relative z-10 mx-auto max-w-7xl scroll-mt-8 px-6 py-16">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:p-12">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Sobre VECTRALYA
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight">
            Experiencia cloud con enfoque práctico
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            VECTRALYA es una consultora de cloud computing que acompaña a empresas en Perú y Chile
            en estrategia, arquitectura, seguridad y operaciones sobre AWS, Azure y Google Cloud.
            Sumamos 8 años de experiencia en plataformas cloud y 26 años de trayectoria profesional
            en total, con un modelo de trabajo remoto y transferencia de conocimiento al equipo
            interno del cliente.
          </p>
          <p className="mt-4 text-muted leading-relaxed">
            Nuestro enfoque es pragmático: diagnosticar con criterios objetivos, diseñar
            arquitectura alineada al negocio e implementar con seguridad y FinOps desde el primer
            día, sin dependencia permanente del proveedor.
          </p>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:gap-2.5"
          >
            <Linkedin className="size-4" aria-hidden="true" />
            Síguenos en LinkedIn
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8">
          <h3 className="font-display text-xl font-semibold">Señales de confianza</h3>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Publicaremos aquí certificaciones, casos de éxito y testimonios cuando tengamos
            material verificable. Por ahora quedan como espacio reservado.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-dashed border-white/15 bg-brand/30 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">TODO</p>
              <h4 className="mt-2 font-display font-semibold">Certificaciones</h4>
              <p className="mt-2 text-sm text-muted">
                AWS, Azure, Google Cloud e ISO 27001 — pendiente de datos reales para publicar.
              </p>
            </div>
            <div className="rounded-2xl border border-dashed border-white/15 bg-brand/30 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">TODO</p>
              <h4 className="mt-2 font-display font-semibold">Casos de éxito</h4>
              <p className="mt-2 text-sm text-muted">
                Historias de migración, FinOps o modernización — pendiente de autorización del
                cliente.
              </p>
            </div>
            <div className="rounded-2xl border border-dashed border-white/15 bg-brand/30 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">TODO</p>
              <h4 className="mt-2 font-display font-semibold">Testimonios</h4>
              <p className="mt-2 text-sm text-muted">
                Citas de clientes con nombre y cargo — pendiente de recopilar y aprobar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="relative z-10 mx-auto max-w-7xl scroll-mt-8 px-6 py-16">
      <div className="mb-10 max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Preguntas frecuentes
        </span>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight">
          Respuestas claras para empresas en Perú y Chile
        </h2>
        <p className="mt-3 text-muted">
          Dudas habituales sobre migración a la nube, assessment, costos, seguridad y cómo
          trabajamos de forma remota.
        </p>
      </div>
      <div className="space-y-4">
        {faqs.map((item) => (
          <div
            key={item.question}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
          >
            <h3 className="font-display text-lg font-semibold">{item.question}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const accessKey =
      (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined) || "YOUR_ACCESS_KEY_HERE";

    formData.set("access_key", accessKey);
    formData.set("subject", "Nuevo contacto desde VECTRALYA");
    formData.set("from_name", "VECTRALYA Web");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(
          data.message ||
          "No se pudo enviar el mensaje. Por favor intenta más tarde o escríbenos a hola@vectralya.com.",
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Error de conexión. Por favor verifica tu red o escríbenos directamente a hola@vectralya.com.",
      );
    }
  };

  return (
    <section id="contacto" className="relative z-10 mx-auto max-w-7xl scroll-mt-8 px-6 py-16 pb-24">
      <div className="grid gap-10 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:grid-cols-2 lg:p-12">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-tight">Hablemos de tu nube</h2>
          <p className="mt-4 max-w-md text-muted">
            Cuéntanos tu reto y te respondemos en menos de 24 horas laborables.
          </p>
          <div className="mt-8 space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-lg bg-accent/15 text-accent">
                <Mail className="size-4" />
              </span>
              <a
                href="mailto:hola@vectralya.com"
                className="text-ink/80 transition hover:text-accent"
              >
                hola@vectralya.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-lg bg-accent/15 text-accent">
                <MapPin className="size-4" />
              </span>
              <span className="text-ink/80">Consultoría cloud en Perú y Chile · Remoto</span>
            </div>
          </div>
        </div>

        {status === "success" ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl">
            <span className="grid size-14 place-items-center rounded-2xl bg-accent/20 text-accent">
              <CheckCircle2 className="size-7" />
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold">¡Mensaje enviado con éxito!</h3>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Gracias por contactarnos. Hemos recibido tu consulta y te responderemos en menos de 24
              horas laborables.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-6 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold backdrop-blur transition hover:bg-white/10"
            >
              Enviar otro mensaje
            </button>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                required
                placeholder="Nombre"
                className="w-full rounded-xl border border-white/10 bg-brand/40 px-4 py-3 text-sm placeholder:text-muted/70 focus:border-accent/60 focus:outline-none"
              />
              <input
                type="text"
                name="company"
                placeholder="Empresa"
                className="w-full rounded-xl border border-white/10 bg-brand/40 px-4 py-3 text-sm placeholder:text-muted/70 focus:border-accent/60 focus:outline-none"
              />
            </div>
            <input
              type="email"
              name="email"
              required
              placeholder="Email corporativo"
              className="w-full rounded-xl border border-white/10 bg-brand/40 px-4 py-3 text-sm placeholder:text-muted/70 focus:border-accent/60 focus:outline-none"
            />
            <textarea
              rows={4}
              name="message"
              required
              placeholder="Cuéntanos tu proyecto"
              className="w-full resize-none rounded-xl border border-white/10 bg-brand/40 px-4 py-3 text-sm placeholder:text-muted/70 focus:border-accent/60 focus:outline-none"
            />
            {status === "error" && (
              <div className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-200">
                <AlertCircle className="size-5 shrink-0 text-red-400" />
                <p>{errorMessage}</p>
              </div>
            )}
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-semibold text-brand transition hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Enviando mensaje...</span>
                </>
              ) : (
                <span>Enviar mensaje</span>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
