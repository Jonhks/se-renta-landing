"use client";
import { useState } from "react";
export default function Contact({ email }: {email: string | null}) {
  const [category,setCategory] = useState("Sugerencia");
  const [message,setMessage] = useState("");
  const [status,setStatus] = useState("");
  return <section className="wrap section guide" id="contacto" aria-labelledby="contact-title">
    <span className="eyebrow">Ayúdanos a mejorar</span><h2 id="contact-title">Contacto y sugerencias</h2>
    <p>¿Encontraste un error, tienes una idea o necesitas comunicar un problema? Queremos escuchar a la comunidad.</p>
    {email ? <form className="contact-form" onSubmit={e=>{
      e.preventDefault();
      if(message.trim().length<10) {setStatus("Escribe al menos 10 caracteres.");return;}
      const url="mailto:"+email+"?subject="+encodeURIComponent("Se Renta · "+category)+"&body="+encodeURIComponent(message.trim());
      window.location.href=url;
      setStatus("Se solicitó abrir tu aplicación de correo. Revisa y envía el mensaje desde allí.");
    }}>
      <label htmlFor="contact-category">Motivo</label><select id="contact-category" value={category} onChange={e=>setCategory(e.target.value)}>
        <option>Sugerencia</option><option>Problema técnico</option><option>Abuso o moderación</option><option>Consulta de privacidad</option>
      </select>
      <label htmlFor="contact-message">Mensaje</label><textarea id="contact-message" value={message} onChange={e=>setMessage(e.target.value)} required minLength={10} maxLength={1000} rows={5} />
      <p>No incluyas datos de terceros, documentos ni contraseñas. El formulario no guarda tu mensaje: se abrirá tu aplicación de correo para que decidas si lo envías.</p>
      <button className="button primary" type="submit">Preparar correo</button>
      <p role="status">{status}</p>
      <p><a href={"mailto:"+email}>Escribir directamente</a></p>
    </form> : <p role="status">Estamos preparando el canal de contacto sin cuenta. Por ahora, las personas invitadas pueden enviar comentarios privados desde Mi comunidad.</p>}
    <p><a href="/privacidad">Privacidad (borrador)</a> · <a href="/terminos">Términos (borrador)</a></p>
  </section>;
}
