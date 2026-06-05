import { Montserrat } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
});

export const metadata = {
  title: 'Gestor PLV Distribución | PTV Telecom',
  description: 'Plataforma de gestión del material PLV para el canal de distribución de PTV Telecom',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={montserrat.variable}>
      <body className={montserrat.className}>
        {children}
      </body>
    </html>
  );
}
