"use client";

import { useState } from "react";
import { SeRentaIcon } from "@/components/icons/SeRentaLogo";

const steps = [
  { title: "Una renta por verificar", copy: "Ves un letrero en tu colonia y encuentras una oferta que dice corresponder a esa vivienda. Antes de pagar, conviene verificar lo que se puede comprobar.", status: "Sin publicar", signal: "black", detail: "Información por comprobar", foot: "No envíes anticipos sin verificar el inmueble y a quien lo ofrece." },
  { title: "Compartes lo observado", copy: "Con tu cuenta, marcas la zona aproximada y registras lo que viste. El reporte aún no tiene consenso. No compartas teléfonos, rostros ni información privada.", status: "Sin consenso", signal: "black", detail: "Reporte comunitario nuevo", foot: "Publicar un reporte no genera reputación automáticamente." },
  { title: "La comunidad advierte", copy: "Otros vecinos observan inconsistencias y emiten señales de posible fraude. Si predominan las alertas, el reporte cambia a amarillo.", status: "Posible riesgo", signal: "yellow", detail: "Señales de riesgo predominantes", foot: "Una señal de riesgo no es una prueba de fraude ni una acusación contra alguien." },
  { title: "Se revisa el reporte", copy: "Cuando se alcanza el umbral inicial de alertas de fraude, el reporte se retira del mapa para revisión. El equipo de moderación evalúa las señales y existe derecho a apelar.", status: "Retirado para revisión", signal: "red", detail: "Revisión de moderación", foot: "La comunidad ayuda a reducir riesgos; ningún estado garantiza que una renta sea segura." },
];

export default function ReportDemo() {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  return (
    <div className="demo">
      <div className="demo-head"><span className="demo-label"><span aria-hidden="true">●</span> Simulación · Sin viviendas reales</span><span>Paso {index + 1} de {steps.length}</span></div>
      <div className="demo-steps" aria-label="Pasos de la demostración">
        {steps.map((item, i) => <button key={item.title} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}><span>{i+1}</span>{item.title}</button>)}
      </div>
      <div className="demo-body">
        <div className="demo-map" role="img" aria-label={"Mapa ilustrativo, " + step.status + ". No se muestra ninguna ubicación real."}>
          <div className="map-park park-one" /><div className="map-park park-two" />
          <div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" /><div className="map-road road-four" />
          <span className="map-zone">Colonia de ejemplo</span>
          <span className="map-zone map-zone-two">Zona aproximada</span>
          {index === steps.length - 1 ? <span className="map-removal">Reporte retirado del mapa</span> : <span className={"map-pin " + step.signal + (index === 0 ? " map-pin-draft" : "")}><SeRentaIcon size={52} color="currentColor" /></span>}
          <div className="map-caption">Mapa ilustrativo · CDMX</div>
        </div>
        <div className="demo-detail" aria-live="polite" aria-atomic="true">
          <span className="status-pill"><span className={"signal " + step.signal} aria-hidden="true" />{step.status}</span>
          <h3>{step.title}</h3>
          <p>{step.copy}</p>
          <div className="demo-listing"><span>Vivienda de ejemplo</span><b>{step.detail}</b><small>No es una oferta real</small></div>
          <p className="demo-foot">{step.foot}</p>
        </div>
      </div>
      <div className="demo-controls">
        <button type="button" className="button secondary" onClick={() => setIndex(i => Math.max(0, i-1))} disabled={index === 0}>Anterior</button>
        <div className="progress-dots" aria-hidden="true">{steps.map((_, i) => <span key={i} className={i === index ? "active" : ""} />)}</div>
        <button type="button" className="button primary" onClick={() => setIndex(i => (i+1)%steps.length)}>{index === steps.length-1 ? "Repetir demo" : "Siguiente paso"} <span aria-hidden="true">→</span></button>
      </div>
    </div>
  );
}
