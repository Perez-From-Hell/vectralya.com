import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "../components/legal-page";

const TITLE = "Política de privacidad | VECTRALYA";
const DESCRIPTION =
  "Política de privacidad de VECTRALYA: cómo tratamos los datos de contacto enviados desde el formulario web. Sin cookies de rastreo.";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://vectralya.com/privacidad/" },
      { property: "og:image", content: "https://vectralya.com/og-image.jpg" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: "https://vectralya.com/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://vectralya.com/privacidad/" }],
  }),
  component: PrivacidadPage,
});

function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad" updated="5 de diciembre de 2026">
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">1. Responsable</h2>
        <p>
          El responsable del tratamiento de los datos facilitados a través de este sitio es
          VECTRALYA. Contacto:{" "}
          <a href="mailto:hola@vectralya.com" className="text-accent hover:underline">
            hola@vectralya.com
          </a>
          .
        </p>
        <p className="text-muted">
          TODO: completar razón social, documento de identidad fiscal (RUC/RUT/NIF) y domicilio
          fiscal cuando estén disponibles.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">2. Datos que recogemos</h2>
        <p>
          Solo tratamos los datos que nos envías voluntariamente mediante el formulario de contacto
          o por correo electrónico: nombre, empresa (opcional), email y mensaje.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">3. Finalidad</h2>
        <p>
          Responder a tu consulta, gestionar la relación comercial solicitada y, si procede,
          enviarte información relacionada con los servicios de consultoría cloud de VECTRALYA.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">4. Base legitimadora</h2>
        <p>
          El tratamiento se basa en tu consentimiento al enviar el formulario o el correo, y en el
          interés legítimo de atender solicitudes de información profesional.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">
          5. Encargados y herramientas
        </h2>
        <p>
          El formulario web utiliza Web3Forms para el envío de mensajes. El proveedor trata los
          datos como encargado del envío. No incorporamos cookies de publicidad ni de analítica de
          terceros en este sitio.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">6. Conservación</h2>
        <p>
          Conservamos los mensajes el tiempo necesario para gestionar la consulta y las obligaciones
          legales aplicables. Puedes solicitar la eliminación escribiendo a{" "}
          <a href="mailto:hola@vectralya.com" className="text-accent hover:underline">
            hola@vectralya.com
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">7. Derechos</h2>
        <p>
          Según la normativa aplicable en tu país (por ejemplo, protección de datos personales en
          Perú o Chile), puedes solicitar acceso, rectificación, eliminación u oposición al
          tratamiento de tus datos contactando a hola@vectralya.com.
        </p>
        <p className="text-muted">
          TODO: indicar autoridad de control de referencia cuando se confirme la jurisdicción
          principal (p. ej. autoridad peruana o chilena de protección de datos).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-ink">8. Cookies</h2>
        <p>
          Esta web se declara libre de cookies de rastreo. No usamos cookies publicitarias ni de
          analítica de terceros. Si en el futuro se añaden cookies no esenciales, actualizaremos
          esta política y, cuando corresponda, solicitaremos consentimiento.
        </p>
      </section>
    </LegalPage>
  );
}
