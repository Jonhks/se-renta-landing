"use client";

import { useState } from "react";
import { SeRentaIcon } from "@/components/icons/SeRentaLogo";

const steps = [
  { title: "Ves un letrero", copy: "Mientras caminas por tu colonia, descubres un letrero de renta. Anotas lo que observas sin exponer datos personales.", status: "Sin publicar", signal: "black", detail: "Ubicación aproximada por definir", foot: "El letrero aún no aparece en el mapa." },
  { title: "Compartes el reporte", copy: "Con tu cuenta, marcas la zona, escribes el precio observado y una descripción breve. La comunidad recibe un reporte todavía sin consenso.", status: "Sin consenso", signal: "black", detail: "Precio observado · $8,500 MXN", foot: "Publicar un reporte no genera reputación automáticamente." },
  { title: "Vecinos corroboran", copy: "Otras personas pasan por la zona y confirman lo que vieron. Si predominan las confirmaciones, el estado cambia a verde.", status: "Confirmaciones predominantes", signal: "green", detail: "Varios vecinos confirmaron", foot: "El reconocimiento requiere corroboración independiente y revisión humana." },
  { title: "La información cambia", copy: "El letrero desaparece y vecinos señalan que la vivienda ya no está disponible. Al alcanzar el criterio de inactividad se muestra gris.", status: "Posiblemente no disponible", signal: "gray", detail: "Señales de inactividad", foot: "Verifica siempre por tu cuenta; un estado no es una garantía." },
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
          <span className={"map-pin " + step.signal + (index === 0 ? " map-pin-draft" : "")}><SeRentaIcon size={52} color="currentColor" /></span>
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
