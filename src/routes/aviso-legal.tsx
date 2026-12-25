import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "../components/legal-page";

const TITLE = "Aviso legal | VECTRALYA";
const DESCRIPTION =
  "Aviso legal de VECTRALYA, consultora cloud en Perú y Chile. Condiciones de uso del sitio web vectralya.com.";

export const Route = createFileRoute("/aviso-legal")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://vectralya.com/aviso-legal/" },
      { property: "og:image", content: "https://vectralya.com/og-image.jpg" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: "https://vectralya.com/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://vectralya.com/aviso-legal/" }],
  }),
  component: AvisoLegalPage,
});

function AvisoLegalPage() {
  return (
    <LegalPage title="Aviso legal" updated="5 de diciembre de 2026">
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">1. Titular del sitio</h2>
        <p>
          Este sitio web (https://vectralya.com) es operado por VECTRALYA, consultora de cloud
          computing. Contacto:{" "}
          <a href="mailto:hola@vectralya.com" className="text-accent hover:underline">
            hola@vectralya.com
          </a>
          .
        </p>
        <p className="text-muted">
          TODO: completar razón social, documento fiscal (RUC/RUT/NIF), domicilio y datos
          registrales cuando estén disponibles.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">2. Objeto</h2>
        <p>
          La web informa sobre los servicios de consultoría cloud de VECTRALYA (estrategia,
          arquitectura, seguridad, formación, software a medida y modernización) dirigidos a
          empresas, en especial en Perú y Chile.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">3. Condiciones de uso</h2>
        <p>
          El acceso y uso de este sitio implica la aceptación de este aviso. El contenido tiene
          carácter informativo y no constituye oferta vinculante, asesoramiento jurídico ni
          compromiso contractual hasta formalizar un acuerdo por escrito.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">4. Propiedad intelectual</h2>
        <p>
          Los textos, marcas, logotipos y elementos gráficos de VECTRALYA están protegidos. Queda
          prohibida su reproducción o uso comercial sin autorización previa, salvo el derecho a
          citar con atribución en contextos legítimos.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">
          5. Limitación de responsabilidad
        </h2>
        <p>
          VECTRALYA procura la exactitud de la información publicada, pero no garantiza la ausencia
          de errores tipográficos ni la idoneidad de los contenidos para un caso concreto. El uso de
          la información del sitio es bajo responsabilidad del usuario.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">6. Enlaces externos</h2>
        <p>
          Este sitio puede enlazar a recursos de terceros (por ejemplo, LinkedIn o proveedores
          cloud). VECTRALYA no controla ni responde por el contenido o las políticas de esos sitios.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">7. Legislación aplicable</h2>
        <p className="text-muted">
          TODO: indicar ley y fueros aplicables cuando se confirme la jurisdicción societaria
          principal (Perú, Chile u otra).
        </p>
      </section>
    </LegalPage>
  );
}
