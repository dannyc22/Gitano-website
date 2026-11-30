import type { Metadata } from 'next'
import './globals.css'

const title = 'Gitano'
const description = 'Magia que sorprende, conecta y deja una historia para recordar. Conoce a Gitano y consulta por un show de magia para tu evento en Colombia.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
  title, description,
  openGraph: { type: 'website', locale: 'es_CO', title, description, url: '/', siteName: 'Gitano', images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="es-CO"><body>{children}</body></html>
}
