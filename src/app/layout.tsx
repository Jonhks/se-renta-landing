import "./globals.css";
export const metadata = {
  robots: { index: false, follow: false },
  title: "Se Renta | Prevención comunitaria de fraudes de renta",
  description:
    "De la comunidad, para la comunidad. Compartimos observaciones y señales de riesgo para ayudar a prevenir fraudes de renta.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <body>{children}<footer aria-label="Información de versión" style={{ textAlign: "center", padding: "16px", fontSize: "12px", color: "#52635c", background: "#f5f4ee" }}>Se Renta · v2.0.0-beta · Commit: {process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local"} · {process.env.VERCEL_ENV === "production" ? "Producción" : "Pruebas"}</footer></body>
    </html>
  );
}
