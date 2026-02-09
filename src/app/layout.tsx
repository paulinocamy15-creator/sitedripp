import './globals.css';
import { ReactNode } from 'react';
import { Metadata } from 'next';
import Script from "next/script";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";

export const metadata: Metadata = {
  title: 'Dripp | Agência de Influência e Criatividade',
  description: 'Conectamos marcas e criadores por meio de conteúdo autêntico, estratégico e culturalmente relevante. A Dripp é uma agência da nova geração.',
    icons: {
    icon: '/dripp-logo.png',
    apple: '/dripp-logo.png',
  },
  keywords: ['marketing de influência', 'creators', 'agência digital', 'dripp', 'estratégia de conteúdo', 'comunidade'],
  authors: [{ name: 'Dripp' }],
  openGraph: {
    title: 'Dripp | Agência de Influência e Criatividade',
    description: 'Conectamos marcas e criadores por meio de conteúdo autêntico, estratégico e culturalmente relevante.',
    url: 'https://dripp.com.br',
    siteName: 'Dripp',
    locale: 'pt_BR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Script
          id="orchids-browser-logs"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
          strategy="afterInteractive"
          data-orchids-project-id="b703db35-7442-41dc-be3e-894e51a03fca"
        />
        {children}
        <VisualEditsMessenger />
      </body>
    </html>
  );
}


