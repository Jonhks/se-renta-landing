import Image from "next/image";
import { SeRentaIcon } from "@/components/icons/SeRentaLogo";
import ReportDemo from "./report-demo";
import Contact from "./contact";

const states = [
  ["black", "Negro", "Sin consenso todavía."],
  ["green", "Verde", "Predominan las confirmaciones."],
  ["yellow", "Amarillo", "Predominan las señales de posible fraude."],
  ["gray", "Gris", "Hay señales de que ya no está disponible."],
  ["red", "Rojo", "Retirado del mapa para revisión tras alcanzar el umbral inicial de alertas."],
];

// Only an explicitly configured HTTPS URL can send users to the app.
function getAppUrl() {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_APP_URL || "");
    return url.protocol === "https:" && !url.username && !url.password && !url.search && !url.hash && url.pathname === "/" ? url.origin : null;
  } catch {
    return null;
  }
}

export default function Home() {
  const appUrl = getAppUrl() ?? "https://se-renta-app-web.vercel.app";
  const configuredEmail = process.env.VERCEL_ENV==="production"?process.env.NEXT_PUBLIC_PROJECT_EMAIL?.trim()||"":process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";
  const contactEmail = /^[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(configuredEmail) ? configuredEmail : null;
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
        <a className="nav-cta" href={appUrl || "#demo"}>{appUrl ? "Entrar a Se Renta" : "Ver demostración"}</a>
      </header>
      <main id="contenido">
        <section className="hero wrap" id="inicio">
          <div className="hero-copy">
            <span className="eyebrow">De la comunidad, para la comunidad</span>
            <h1>Prevenir fraudes de renta <em>es tarea de todos.</em></h1>
            <p>Una red comunitaria para prevenir fraudes de renta: crea nuevos avisos de lo que observas, valida los que ya existen y comparte señales de riesgo antes de que alguien entregue dinero.</p>
            <div className="hero-actions">
              {appUrl && <a className="button primary" href={appUrl}>Consultar avisos <span aria-hidden="true">↗</span></a>}
              {appUrl && <a className="button secondary" href={appUrl + "/#crear-aviso"}>Crear un aviso</a>}
              <a className={appUrl ? "text-link" : "button primary"} href="#demo">Ver cómo funciona <span aria-hidden="true">↘</span></a>
            </div>
            <p className="hero-note">Piloto privado en CDMX · Acceso por invitación. La demostración no requiere cuenta.</p>
          </div>
          <figure className="hero-photo">
            <Image src="/images/calle-cdmx.webp" alt="Escena ilustrativa de una calle residencial en Ciudad de México con un letrero de renta" width={1100} height={825} priority sizes="(max-width: 760px) 100vw, 50vw" />
            <figcaption>Imagen ilustrativa generada · No es una oferta de renta</figcaption>
            <div className="photo-card" aria-hidden="true"><span className="photo-pin"><SeRentaIcon size={30} color="#eed171" /></span><div><b>Un reporte puede evitar un engaño.</b><span>Tu observación puede proteger a otra persona.</span></div></div>
          </figure>
        </section>
        <section className="intro-band" id="como-funciona">
          <div className="wrap section">
            <div className="section-heading">
              <div><span className="eyebrow">La idea es sencilla</span><h2>De la comunidad,<br />para la comunidad.</h2></div>
              <p>La comunidad es quien observa, aporta evidencia y se cuida. No intermediamos operaciones inmobiliarias: buscamos reducir el riesgo de engaños entre todos.</p>
            </div>
            <div className="step-grid">
              <article><span className="step-icon" aria-hidden="true">⌖</span><h3>Consulta antes de confiar</h3><p>Conoce lo que otros vecinos observaron, las confirmaciones y las señales de riesgo. El mapa es una herramienta de prevención, no un catálogo de viviendas.</p></article>
              <article><span className="step-icon" aria-hidden="true">＋</span><h3>Crea un aviso nuevo</h3><p>¿Viste un letrero que aún no aparece? Con tu cuenta, marca su ubicación aproximada en el mapa y agrega el precio o una descripción. No incluyas datos personales.</p></article>
              <article><span className="step-icon" aria-hidden="true">✓</span><h3>Valida un aviso existente</h3><p>Si pasaste por ahí, confirma si sigue disponible o señala un riesgo. Tu voto puede cambiar mientras el reporte esté visible.</p></article>
            </div>
          </div>
        </section>
        <section className="wrap section" id="demo">
          <div className="section-heading">
            <div><span className="eyebrow">Demostración interactiva</span><h2>Así nos cuidamos entre vecinos.</h2></div>
            <p>Practica cómo crear tu propio aviso en el mapa, cómo la comunidad lo valida y qué ocurre si aparecen señales de posible fraude.</p>
          </div>
          <ReportDemo />
          {appUrl && <div className="app-after-demo"><p>¿Listo para contribuir? En el piloto necesitarás una cuenta autorizada.</p><a className="button primary" href={appUrl}>Ir a la aplicación <span aria-hidden="true">↗</span></a></div>}
        </section>
        <section className="trust-band" id="confianza">
          <div className="wrap section trust-grid">
            <div>
              <span className="eyebrow">La confianza se construye entre todos</span>
              <h2>La reputación se gana,<br />no se compra.</h2>
              <p>No premiamos publicar por publicar. Las aportaciones necesitan corroboración independiente y revisión humana para recibir reconocimiento.</p>
              <ul className="trust-checks">
                <li>Un voto por persona y reporte.</li>
                <li>Sin puntos solo por volumen de publicaciones ni autovotos.</li>
                <li>Reconocimiento público opcional, con alias.</li>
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
        <section className="wrap section community-details" id="comunidad">
          <div className="section-heading">
            <div><span className="eyebrow">Compromiso comunitario</span><h2>Una comunidad que cuida y reconoce.</h2></div>
            <p>Buscar dónde vivir no debería significar arriesgar tu dinero. El valor de Se Renta está en observar, corroborar y ayudar a otras personas.</p>
          </div>
          <div className="step-grid">
            <article><h3>Primera huella</h3><p>Reconocimiento por empezar a contribuir con información corroborada.</p></article>
            <article><h3>Guía de barrio</h3><p>Reconocimiento por construir una trayectoria de aportaciones de calidad.</p></article>
            <article><h3>Referente comunitario</h3><p>Reconocimiento por una trayectoria sostenida. Las insignias y puntos pueden retirarse si cambia la evidencia.</p></article>
          </div>
          <p className="community-note">Participar públicamente en los reconocimientos es voluntario. Nuestro compromiso es no vender tus datos personales. No publiques datos privados de otras personas.</p>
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
        <section className="wrap section guide" id="preguntas" aria-labelledby="preguntas-title">
          <span className="eyebrow">Participar con responsabilidad</span>
          <h2 id="preguntas-title">Preguntas frecuentes</h2>
          <details><summary>¿Necesito una cuenta?</summary><p>Puedes probar la demostración sin cuenta. El piloto privado exige una cuenta invitada para acceder al mapa y contribuir. El acceso con Google sigue en preparación.</p></details>
          <details><summary>¿Qué puedo publicar o corregir?</summary><p>Marca la ubicación aproximada de un letrero y añade el precio o una descripción. Puedes editar tus avisos; algunas correcciones requieren revisión. No incluyas teléfonos, rostros, documentos ni información personal.</p></details>
          <details><summary>¿Qué pasa si un aviso es falso o está desactualizado?</summary><p>Selecciona la señal que corresponda a lo que observaste. Puedes cambiar o retirar tu voto. Los avisos caducan; si se alcanza el umbral de alertas, se retiran para revisión. Una alerta no es una acusación probada. Las decisiones se pueden apelar.</p></details>
          <details><summary>¿Cómo llevo Se Renta en mi celular?</summary><p>Abre la aplicación desde tu navegador. En iPhone, usa Compartir y Agregar a inicio en Safari. En Android, abre el menú de Chrome y busca Agregar a pantalla de inicio si está disponible. La app está preparada para instalarse cuando el navegador lo permite; el mapa necesita internet. Las notificaciones push aún no están habilitadas.</p>{appUrl && <a className="text-link" href={appUrl}>Abrir la aplicación</a>}</details>
          <details><summary>¿Cómo reporto un abuso o envío sugerencias?</summary><p>En el piloto, abre Mi comunidad y envía un comentario privado a moderación. Para una alerta sobre un aviso, utiliza los controles de ese aviso. Consulta también nuestra sección de contacto.</p>{appUrl && <a className="text-link" href={appUrl + "/#mi-comunidad"}>Ir a Mi comunidad</a>}</details>
          <details><summary>¿Es un portal de renta o garantiza que no habrá fraude?</summary><p>No. Es una herramienta comunitaria de prevención. No intermediamos rentas, no cobramos depósitos ni garantizamos la veracidad o seguridad de un aviso. Antes de pagar, verifica el inmueble y a quien lo ofrece.</p></details>
        </section>
        <Contact email={contactEmail} />
        <section className="wrap section end">
          <span className="eyebrow">De la comunidad, para la comunidad</span>
          <h2>Tu aportación puede proteger a otra persona.</h2>
          <p>Estamos preparando el piloto en CDMX. Conoce cómo ayudar a prevenir engaños sin acusar a nadie sin evidencia.</p>
          <a className="button primary" href={appUrl || "#demo"}>{appUrl ? "Entrar al piloto" : "Descubre cómo ayudar"}</a>
        </section>
      </main>
      <footer className="site-footer wrap"><a className="brand" href="#inicio"><SeRentaIcon size={30} color="#eac565" /> Se Renta.</a><span>De la comunidad, para la comunidad · The Nexus</span><div className="footer-links"><a href="#inquilinos">Guía para inquilinos</a><a href="#preguntas">Preguntas frecuentes</a><a href="#contacto">Contacto</a><a href="/terminos">Términos (borrador)</a><a href="/privacidad">Privacidad (borrador)</a>{appUrl && <a href={appUrl}>Abrir app</a>}</div></footer>
    </>
  );
}
