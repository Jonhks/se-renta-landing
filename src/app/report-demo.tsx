"use client";

import { useState } from "react";
import { SeRentaIcon } from "@/components/icons/SeRentaLogo";

const steps = [
  { title: "Encuentra un letrero", copy: "Ves un letrero de renta en tu colonia. Si aún no aparece en el mapa, tú puedes crear un aviso para que otros vecinos tengan información antes de entregar dinero.", status: "Sin publicar", signal: "black", detail: "Información por comprobar", foot: "No envíes anticipos sin verificar el inmueble y a quien lo ofrece." },
  { title: "Crea tu aviso", copy: "En la aplicación, inicia sesión y selecciona Crear aviso o reportar un letrero. Marca la ubicación aproximada y agrega el precio o una descripción de lo que observaste.", status: "Borrador", signal: "black", detail: "Completa el aviso", foot: "Usa datos ficticios en esta demo. No incluyas teléfonos, rostros ni información privada." },
  { title: "Aviso publicado", copy: "Ya aparece en el mapa como un aviso nuevo, sin consenso. Otros vecinos pueden corroborar lo que observaste, indicar que ya no está disponible o señalar un posible riesgo.", status: "Sin consenso", signal: "black", detail: "Aviso comunitario nuevo", foot: "Publicar no genera reputación automáticamente: importa la calidad de la evidencia, no la cantidad." },
  { title: "Valida otro aviso", copy: "Cuando encuentres un aviso existente, ábrelo y aporta tu observación: confirma el letrero, señala que dejó de estar disponible o advierte un posible fraude. Si predominan las alertas, cambia a amarillo.", status: "Posible riesgo", signal: "yellow", detail: "Señales de riesgo predominantes", foot: "Una señal de riesgo no es una prueba de fraude ni una acusación contra alguien." },
  { title: "Se revisa el reporte", copy: "Cuando se alcanza el umbral inicial de alertas de fraude, el reporte se retira del mapa para revisión. El equipo de moderación evalúa las señales y existe derecho a apelar.", status: "Retirado para revisión", signal: "red", detail: "Revisión de moderación", foot: "La comunidad ayuda a reducir riesgos; ningún estado garantiza que una renta sea segura." },
];

export default function ReportDemo() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(false);
  const [price, setPrice] = useState("8500");
  const [description, setDescription] = useState("Letrero visible desde la calle.");
  const [published, setPublished] = useState<{price:string; description:string} | null>(null);
  const step = steps[index];
  const creating = index === 1;
  const priceValid = price === "" || (Number.isInteger(Number(price)) && Number(price) > 0 && Number(price) <= 10000000);
  const canPublish = selected && priceValid && (price !== "" || description.trim() !== "");
  function reset() {
    setIndex(0);
    setSelected(false);
    setPrice("8500");
    setDescription("Letrero visible desde la calle.");
    setPublished(null);
  }
  return (
    <div className="demo">
      <div className="demo-head"><span className="demo-label"><span aria-hidden="true">●</span> Simulación · Sin viviendas reales</span><span>Paso {index + 1} de {steps.length}</span></div>
      <div className="demo-steps" aria-label="Pasos de la demostración">
        {steps.map((item, i) => <button key={item.title} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}><span>{i+1}</span>{item.title}</button>)}
      </div>
      <div className="demo-body">
        <div className="demo-map" role="region" aria-label={"Mapa ilustrativo, " + step.status + ". No se muestra ninguna ubicación real."}>
          <div className="map-park park-one" aria-hidden="true" /><div className="map-park park-two" aria-hidden="true" />
          <div className="map-road road-one" aria-hidden="true" /><div className="map-road road-two" aria-hidden="true" /><div className="map-road road-three" aria-hidden="true" /><div className="map-road road-four" aria-hidden="true" />
          <span className="map-zone">Colonia de ejemplo</span>
          <span className="map-zone map-zone-two">Zona aproximada</span>
          {index === steps.length - 1 ? <span className="map-removal">Reporte retirado del mapa</span> : (!creating || selected) && <span aria-hidden="true" className={"map-pin " + step.signal + (index <= 1 ? " map-pin-draft" : "")}><SeRentaIcon size={52} color="currentColor" /></span>}
          {creating && <button type="button" className="demo-map-select" aria-pressed={selected} onClick={() => setSelected(!selected)}>{selected ? "✓ Punto marcado · Cambiar" : "＋ Marcar punto de ejemplo"}</button>}
          <div className="map-caption">Mapa ilustrativo · CDMX</div>
        </div>
        <div className="demo-detail">
          <span className="status-pill" role="status"><span className={"signal " + step.signal} aria-hidden="true" />{step.status}</span>
          <h3>{step.title}</h3>
          <p>{step.copy}</p>
          {creating ? (
            <form className="demo-form" onSubmit={event => {
              event.preventDefault();
              if (!canPublish) return;
              setPublished({price, description:description.trim()});
              setIndex(2);
            }}>
              <label htmlFor="demo-price">Precio mensual (MXN, opcional)</label>
              <input id="demo-price" type="number" min="1" max="10000000" step="1" value={price} onChange={event => setPrice(event.target.value)} />
              <label htmlFor="demo-description">Descripción (opcional)</label>
              <textarea id="demo-description" rows={2} maxLength={500} value={description} onChange={event => setDescription(event.target.value)} />
              <small>Marca el punto y agrega al menos el precio o la descripción.</small>
              <button type="submit" className="button primary" disabled={!canPublish}>Publicar aviso simulado</button>
            </form>
          ) : (
            <div className="demo-listing"><span>Vivienda de ejemplo</span><b>{step.detail}</b>
              {index === 2 && <><span>{published?.price ? Number(published.price).toLocaleString("es-MX", {style:"currency",currency:"MXN",maximumFractionDigits:0}) + " MXN" : published ? "Precio por confirmar" : "$8,500 MXN"}</span><span>{published ? published.description || "Sin descripción" : "Letrero visible desde la calle."}</span><small>{published ? "Aviso simulado publicado. No se guardaron datos." : "Ejemplo de un aviso ya publicado."}</small></>}
              <small>No es una oferta real</small></div>
          )}
          <p className="demo-foot">{step.foot}</p>
        </div>
      </div>
      <div className="demo-controls">
        <button type="button" className="button secondary" onClick={() => setIndex(i => Math.max(0, i-1))} disabled={index === 0}>Anterior</button>
        <div className="progress-dots" aria-hidden="true">{steps.map((_, i) => <span key={i} className={i === index ? "active" : ""} />)}</div>
        {!creating && <button type="button" className="button primary" onClick={() => index === steps.length-1 ? reset() : setIndex(i => i+1)}>{index === steps.length-1 ? "Repetir demo" : "Siguiente paso"} <span aria-hidden="true">→</span></button>}
      </div>
    </div>
  );
}
