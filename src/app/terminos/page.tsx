import Link from "next/link";
export const metadata = {title:"Términos de uso · Se Renta (borrador)"};
export default function Terms() {
  return <main className="wrap section legal-page">
    <Link href="/">← Volver a Se Renta</Link>
    <span className="eyebrow">Borrador para revisión · 19 diciembre 2026</span>
    <h1>Términos de uso del piloto</h1>
    <p className="legal-notice">Documento de revisión interna. No constituye los términos definitivos ni habilita el lanzamiento público.</p>
    <h2>1. Qué es Se Renta</h2><p>Proyecto comunitario para ayudar a prevenir fraudes de renta por medio de avisos y observaciones. No es inmobiliaria, intermediario de contratos ni servicio de pagos. No garantiza la disponibilidad, validez ni seguridad de un inmueble. Antes de entregar dinero, verifica por tu cuenta.</p>
    <h2>2. Acceso y participación</h2><p>La fase de pruebas es privada, por invitación. Utiliza únicamente tu propia cuenta y protege tus credenciales. Los avisos de la demostración son ficticios. Las condiciones económicas futuras no forman parte de este borrador.</p>
    <h2>3. Reglas comunitarias</h2><ul><li>Publica información observable, de buena fe y sin duplicados intencionados.</li><li>No publiques datos personales, teléfonos privados, rostros, documentos, direcciones exactas de terceros ni contenido discriminatorio, intimidatorio o engañoso.</li><li>No suplantes identidades, coordines votos, uses múltiples cuentas para manipular la reputación ni solicites dinero mediante avisos.</li><li>Un voto por persona y aviso, con posibilidad de retirarlo o modificarlo cuando esté habilitado.</li></ul>
    <h2>4. Reputación, revisión y apelación</h2><p>La reputación reconoce calidad y evidencia corroborada, no volumen. Puede revocarse si cambia la evidencia. Las alertas son señales de riesgo, no declaraciones de culpabilidad. Los avisos pueden caducar o retirarse para revisión. Las medidas de cuenta deben ser proporcionadas y considerar el procedimiento de revisión y apelación.</p>
    <h2>5. Contenido y datos</h2><p>Publica únicamente contenido que puedas compartir. Se prevé una autorización limitada a mostrar tus aportaciones para la finalidad comunitaria, pendiente de revisión legal. Consulta el <Link href="/privacidad">borrador de aviso de privacidad</Link>.</p>
    <h2>6. Incidencias y cambios</h2><p>El piloto puede experimentar interrupciones y cambios. Facilitaremos un canal de contacto y avisaremos de cambios materiales antes de que se apliquen. No se limita ningún derecho irrenunciable que corresponda legalmente.</p>
    <h2>7. Pendientes para aprobación</h2><p>Identidad del operador, datos de contacto, condiciones de acceso por edad, licencia de contenido, procedimiento de reclamación y responsabilidad aplicable. El documento definitivo debe revisarse y aprobarse antes del lanzamiento.</p>
  </main>;
}
