import "./globals.css";
export const metadata = {
  robots: { index: false, follow: false },
  title: "Se Renta | Piloto comunitario en CDMX",
  description:
    "Conoce cómo compartir y verificar letreros de renta en tu colonia.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  );
}
