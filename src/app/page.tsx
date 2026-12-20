import Image from "next/image";
import { SeRentaIcon } from "@/components/icons/SeRentaLogo";
import ReportDemo from "./report-demo";

const states = [
  ["black", "Negro", "Sin consenso todavía."],
  ["green", "Verde", "Predominan las confirmaciones."],
  ["yellow", "Amarillo", "Predominan las señales de posible fraude."],
  ["gray", "Gris", "Hay señales de que ya no está disponible."],
  ["red", "Rojo", "Retirado del mapa para revisión tras alcanzar el umbral inicial de alertas."],
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header className="site-header wrap">
        <a className="brand" href="#inicio" aria-label="Se Renta, inicio">
          <SeRentaIcon size={38} color="#eac565" /><span>Se Renta<span className="brand-dot">.</span></span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#confianza">Confianza</a>
          <a href="#inquilinos">Guía</a>
        </nav>
        <a className="nav-cta" href="#demo">Ver demostración</a>
      </header>
      <main id="contenido">
        <section className="hero wrap" id="inicio">
          <div className="hero-copy">
            <span className="eyebrow">Ciudad de México · Piloto privado</span>
            <h1>Tu próximo hogar puede estar a la <em>vuelta de la esquina.</em></h1>
            <p>Descubre los letreros de renta que tus vecinos ven en la calle. Comparte, confirma y ayuda a que buscar hogar sea un poco más fácil y seguro.</p>
            <div className="hero-actions">
              <a className="button primary" href="#demo">Explora cómo funciona <span aria-hidden="true">↘</span></a>
              <a className="text-link" href="#como-funciona">Conoce la comunidad</a>
            </div>
            <p className="hero-note">Sin intermediarios ni depósitos dentro de Se Renta.</p>
          </div>
          <figure className="hero-photo">
            <Image src="/images/calle-cdmx.webp" alt="Escena ilustrativa de una calle residencial en Ciudad de México con un letrero de renta" width={1100} height={825} priority sizes="(max-width: 760px) 100vw, 50vw" />
            <figcaption>Imagen ilustrativa generada · No es una oferta de renta</figcaption>
            <div className="photo-card" aria-hidden="true"><span className="photo-pin"><SeRentaIcon size={30} color="#eed171" /></span><div><b>Un letrero, una oportunidad.</b><span>Comparte lo que ves en tu colonia.</span></div></div>
          </figure>
        </section>
        <section className="intro-band" id="como-funciona">
          <div className="wrap section">
            <div className="section-heading">
              <div><span className="eyebrow">La idea es sencilla</span><h2>De la comunidad,<br />para la comunidad.</h2></div>
              <p>Personas ayudando a personas. No necesitas ser un agente inmobiliario para aportar información útil.</p>
            </div>
            <div className="step-grid">
              <article><span className="step-icon" aria-hidden="true">⌖</span><h3>Descubre</h3><p>Consulta ubicaciones aproximadas y precios observados. El mapa público se habilitará después del piloto.</p></article>
              <article><span className="step-icon" aria-hidden="true">＋</span><h3>Comparte</h3><p>Con tu cuenta, registra un letrero, su ubicación aproximada y el precio o una descripción. No incluyas teléfonos ni datos personales.</p></article>
              <article><span className="step-icon" aria-hidden="true">✓</span><h3>Corrobora</h3><p>Si pasaste por ahí, confirma si sigue disponible o señala un riesgo. Tu voto puede cambiar mientras el reporte esté visible.</p></article>
            </div>
          </div>
        </section>
        <section className="wrap section" id="demo">
          <div className="section-heading">
            <div><span className="eyebrow">Demostración interactiva</span><h2>Así cambia un reporte.</h2></div>
            <p>Prueba el recorrido de un letrero desde que alguien lo descubre hasta que la comunidad actualiza su estado.</p>
          </div>
          <ReportDemo />
        </section>
        <section className="trust-band" id="confianza">
          <div className="wrap section trust-grid">
            <div>
              <span className="eyebrow">Confianza comunitaria</span>
              <h2>La reputación se gana,<br />no se compra.</h2>
              <p>No premiamos publicar por publicar. Las aportaciones necesitan corroboración independiente y revisión humana para recibir reconocimiento.</p>
              <ul className="trust-checks">
                <li>Un voto por persona y reporte.</li>
                <li>Sin puntos solo por volumen de publicaciones.</li>
                <li>Alertas, revisión y derecho a apelar.</li>
                <li>Vigencia inicial de 14 días o hasta 20 con trayectoria verificada.</li>
              </ul>
            </div>
            <div className="legend-card">
              <h3>Lee el estado de cada reporte</h3>
              <dl>{states.map(([color, name, desc]) => <div key={color}><dt><span className={"signal " + color} aria-hidden="true" />{name}</dt><dd>{desc}</dd></div>)}</dl>
              <p className="legend-note">Una alerta no demuestra fraude. Una confirmación no garantiza que la vivienda sea segura ni que siga disponible.</p>
            </div>
          </div>
        </section>
        <section className="wrap safety" aria-labelledby="safety-title">
          <span className="safety-mark" aria-hidden="true">!</span>
          <div><h2 id="safety-title">Antes de entregar dinero</h2><p>Visita el inmueble, verifica la identidad y facultades de quien renta y evita anticipos bajo presión. Se Renta no cobra depósitos, no intermedia contratos y no garantiza anuncios.</p></div>
        </section>
        <div className="wrap">
      <section className="guide section" id="inquilinos" aria-labelledby="guia">
        <span className="eyebrow">Guía práctica · CDMX</span>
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

        </div>
        <section className="stories-band">
          <div className="wrap section">
            <div className="section-heading"><div><span className="eyebrow">Experiencias reales</span><h2>Voces de la comunidad.</h2></div><p>Fragmentos de experiencias previas al piloto, compartidos con autorización. No son reseñas de uso de Se Renta.</p></div>
            <div className="story-grid">
              <blockquote><span aria-hidden="true">“</span><p>Llevaba semanas viendo los mismos anuncios falsos en grupos de Facebook.</p><footer>Experiencia compartida · anuncios falsos</footer></blockquote>
              <blockquote><span aria-hidden="true">“</span><p>Me robaron $6,000 MXN de depósito en un grupo de Facebook por un depa que ni existía.</p><footer>Experiencia compartida · depósito</footer></blockquote>
              <blockquote><span aria-hidden="true">“</span><p>Fui a ver un depa que decía ‘disponible’ en un portal grande y resultó que ya estaba rentado hace 1 mes.</p><footer>Experiencia compartida · disponibilidad</footer></blockquote>
            </div>
          </div>
        </section>
        <section className="wrap section end">
          <span className="eyebrow">Construyamos una mejor forma de buscar hogar</span>
          <h2>El próximo letrero que veas puede ayudar a alguien.</h2>
          <p>Estamos preparando el piloto en CDMX. Explora la demostración y conoce las reglas de la comunidad.</p>
          <a className="button primary" href="#demo">Ver cómo participar</a>
        </section>
      </main>
      <footer className="site-footer wrap"><a className="brand" href="#inicio"><SeRentaIcon size={30} color="#eac565" /> Se Renta.</a><span>Un proyecto de The Nexus · Piloto privado</span><a href="#inquilinos">Guía para inquilinos</a></footer>
    </>
  );
}
