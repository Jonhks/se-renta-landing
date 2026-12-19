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
      <a href="#inquilinos">Consultar la guía para inquilinos ↓</a>
      <section id="confianza">
        <h2>La reputación se gana, no se compra.</h2>
        <p>
          Un voto por persona y reporte. Las aportaciones requieren
          corroboración independiente y revisión humana para ganar reputación.
          Con las reglas iniciales, los reportes duran 14 días, o hasta 20 para
          colaboradores con trayectoria verificada.
        </p>
        <dl>
          {[
            ["Negro", "Sin consenso."],
            ["Verde", "Predominan las confirmaciones."],
            ["Amarillo", "Predominan las señales de posible fraude."],
            ["Gris", "Hay señales de que ya no está disponible."],
            [
              "Rojo",
              "Con las reglas iniciales, tres alertas de fraude retiran el reporte del mapa para revisión. Una alerta no demuestra culpabilidad.",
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
      <section id="inquilinos" aria-labelledby="guia">
        <small>Guía práctica · CDMX</small>
        <h2 id="guia">Antes de rentar, pregunta y guarda evidencia.</h2>
        <p>
          Esta guía te ayuda a preparar una consulta sobre tus derechos como
          inquilino. No determina si una renta o un aumento son legales.
        </p>
        <details>
          <summary>Antes de firmar</summary>
          <p>
            Visita la vivienda. Pregunta quién puede firmar y cómo acreditar su
            autorización. Compara la dirección con el contrato. Pide tiempo para
            leerlo, una copia y aclaraciones por escrito sobre renta, depósito,
            mantenimiento, duración y forma de terminarlo.
          </p>
        </details>
        <details>
          <summary>Al recibir las llaves</summary>
          <p>
            Anota el estado del inmueble, medidores, llaves y fallas. Acuerda
            con la otra parte un inventario fechado. Guarda los recibos y una
            copia de cada acuerdo en un lugar privado.
          </p>
        </details>
        <details>
          <summary>Si te anuncian un aumento o piden que salgas</summary>
          <p>
            Guarda la comunicación, fechas, contrato, renovaciones y
            comprobantes. Pregunta qué regla estaba vigente, qué excepciones
            aplican y qué plazos debes atender. Si recibes una notificación
            oficial busca asesoría cuanto antes. No publiques documentos
            personales en el mapa.
          </p>
        </details>
        <details>
          <summary>Fuentes para preparar tu consulta</summary>
          <p>
            Busca el texto aplicable y sus transitorios en la{" "}
            <a href="https://data.consejeria.cdmx.gob.mx/">
              Consejería Jurídica de la CDMX
            </a>
            . Consulta el{" "}
            <a href="https://www.congresocdmx.gob.mx/">
              Congreso de la Ciudad de México
            </a>{" "}
            para distinguir iniciativas y dictámenes. Una noticia de aprobación
            no basta para conocer la vigencia.
          </p>
        </details>
      </section>
      <section>
        <h2>Voces de la comunidad</h2>
        <p>
          Experiencias compartidas con autorización. Incluyen situaciones
          anteriores al piloto.
        </p>
        <blockquote>
          “Llevaba semanas viendo los mismos anuncios falsos en grupos de
          Facebook. Con este mapa pude ver opciones que apenas habían colgado el
          letrero en la calle ayer.”
        </blockquote>
        <blockquote>
          “Me robaron $6,000 MXN de depósito en un grupo de Facebook por un depa
          que ni existía. Si hubiera existido esta app para verificar antes, me
          habría ahorrado los ahorros de meses.”
        </blockquote>
        <blockquote>
          “Fui a ver un depa que decía &apos;disponible&apos; en un portal grande y
          resultó que ya estaba rentado hace 1 mes. Aquí la comunidad lo marca
          gris y ya no pierdes el tiempo.”
        </blockquote>
        <blockquote>
          “Me encanta que yo misma puedo ir subiendo los letreros que veo por mi
          calle. Es como armar nuestra propia red de vecinos para buscar depa
          sin inmobiliarias abusivas.”
        </blockquote>
      </section>
      <footer>Se Renta · The Nexus</footer>
    </main>
  );
}
