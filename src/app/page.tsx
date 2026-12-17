import { SeRentaIcon } from "@/components/icons/SeRentaLogo";
export default function Home() {
  return (
    <main>
      <header>
        <strong>
          <SeRentaIcon /> Se Renta
        </strong>
        <a href="#confianza">Cómo leer el mapa ↓</a>
      </header>
      <section className="hero">
        <div>
          <small>Ciudad de México · Piloto en preparación</small>
          <h1>Ese letrero que viste puede ser el próximo hogar de alguien.</h1>
          <p>
            Comparte rentas que encuentres al caminar por tu colonia. Entre
            vecinos podemos detectar anuncios vencidos y advertir de posibles
            fraudes.
          </p>
          <a className="cta" href="#pasos">
            Cómo participar ↓
          </a>
        </div>
        <div className="plano" aria-hidden="true">
          <SeRentaIcon size={130} />
          <b>SE RENTA</b>
        </div>
      </section>
      <section id="pasos">
        <h2>De la comunidad, para la comunidad.</h2>
        <div className="grid">
          {[
            [
              "Consulta",
              "Explora el mapa sin registrarte. La ubicación es aproximada y el precio es el que alguien observó.",
            ],
            [
              "Comparte",
              "Entra con Google, marca la zona y agrega el precio o una descripción. Evita teléfonos, rostros y datos privados.",
            ],
            [
              "Verifica",
              "Si pasaste por ahí, confirma si sigue disponible o señala un riesgo. Puedes cambiar o retirar tu voto mientras el reporte esté visible.",
            ],
          ].map(([title, text], i) => (
            <article key={title}>
              <small>0{i + 1}</small>
              <h3>{title}</h3>
              {text}
            </article>
          ))}
        </div>
      </section>
      <section id="confianza">
        <h2>La reputación se gana, no se compra.</h2>
        <p>
          Un voto por persona y reporte. Las aportaciones requieren
          corroboración independiente y revisión humana para ganar reputación.
          Los reportes duran 14 días, o hasta 20 para colaboradores con
          trayectoria verificada.
        </p>
        <dl>
          {[
            ["Negro", "Sin consenso."],
            ["Verde", "Predominan las confirmaciones."],
            ["Amarillo", "Predominan las señales de posible fraude."],
            [
              "Gris",
              "Al menos dos personas indican que ya no está disponible.",
            ],
            [
              "Rojo",
              "Tres alertas de fraude retiran el reporte del mapa para revisión. Una alerta no demuestra culpabilidad.",
            ],
          ].map(([term, desc]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{desc}</dd>
            </div>
          ))}
        </dl>
        <aside>
          <strong>Antes de entregar dinero</strong>
          <p>
            Visita el inmueble y verifica la identidad y facultades de quien
            renta. Evita anticipos bajo presión. Se Renta no cobra depósitos,
            intermedia contratos ni garantiza la seguridad de un anuncio.
          </p>
        </aside>
      </section>
      <footer>Se Renta · The Nexus</footer>
    </main>
  );
}
