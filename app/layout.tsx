import type { Metadata } from 'next'
import './globals.css'
import { UserPreferencesProvider } from '@/lib/contexts/UserPreferencesContext'

export const metadata: Metadata = {
  title: 'MemeForge - AI-Generated Meme Studio',
  description: 'Create viral memes with AI. Generate witty captions and images instantly.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <UserPreferencesProvider>
          {children}
        </UserPreferencesProvider>
      </body>
    </html>
  )
}

