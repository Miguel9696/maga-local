
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MAGA Local | Central de Entregas",
  description: "Sistema de gerenciamento de entregas MAGA Local"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
