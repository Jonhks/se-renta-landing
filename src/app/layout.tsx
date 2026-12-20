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
      <body>{children}</body>
    </html>
  );
}
