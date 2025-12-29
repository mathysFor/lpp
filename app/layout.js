import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

// Load refined sans-serif for body text
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

// Load premium serif for brand name and value proposition
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '600', '700'],
})

export const metadata = {
  title: 'Le Petit Producteur',
  description: 'Des playlists audio et vidéo soigneusement sélectionnées pour votre espace commercial.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  )
}

